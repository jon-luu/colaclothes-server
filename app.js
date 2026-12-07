const express = require("express");
const cors = require("cors");
const multer = require("multer");
const Joi = require("joi");
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Product = require("./models/Product");
const starterProducts = require("./data/products");

// reads MONGODB_URI from the .env file (on Render it's set in the Environment settings)
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3001;

// let the React site (on GitHub Pages) request data from this server
app.use(cors());
app.use(express.json());

// serves public/index.html at "/" and the product photos at /images/...
app.use(express.static("public"));

// ---------- MongoDB ----------
// the first time the database is empty, fill it with the store's starting listings
const addStarterProducts = async () => {
    const count = await Product.countDocuments();
    if (count === 0) {
        await Product.insertMany(starterProducts.map(({ _id, ...product }) => product));
        console.log(`Added ${starterProducts.length} starter products`);
    }
};

mongoose
    .connect(process.env.MONGODB_URI)
    .then(async () => {
        console.log("Connected to mongodb...");
        await addStarterProducts();
    })
    .catch((err) => console.error("could not connect to mongodb...", err));

// ---------- Photo uploads (multer) ----------
// new listing photos are saved to public/images/uploads
const uploadFolder = "./public/images/uploads/";
fs.mkdirSync(uploadFolder, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadFolder);
    },
    filename: (req, file, cb) => {
        // add the time to the front so two photos named "IMG_0001.jpg" don't overwrite each other
        const safeName = file.originalname.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
        cb(null, `${Date.now()}-${safeName}`);
    },
});

const photoTypes = ["image/jpeg", "image/png", "image/webp"];

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (req, file, cb) => {
        if (photoTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Photo must be a JPG, PNG, or WebP image"));
        }
    },
});

// runs multer and turns its errors (too big, wrong type) into a 400 message
const uploadPhoto = (req, res, next) => {
    upload.single("img")(req, res, (err) => {
        if (err) {
            const message = err.code === "LIMIT_FILE_SIZE" ? "Photo must be 5MB or smaller" : err.message;
            res.status(400).send(message);
            return;
        }
        next();
    });
};

// delete a photo that was uploaded with a listing we rejected
const removeUpload = (file) => {
    if (file) fs.unlink(file.path, () => {});
};

// delete a listing's old photo after it's replaced or the listing is deleted
// (only photos people uploaded - the original store photos are never removed)
const removeListingPhoto = (img) => {
    if (img && img.startsWith("images/uploads/")) {
        fs.unlink(path.join("public", img), () => {});
    }
};

// ---------- Joi validation ----------
// the React form (src/validation/listing.js) checks these same rules before sending
const conditions = ["Like New", "Excellent", "Very Good", "Good", "Worn In"];
const categories = ["apparel", "gear"];

// one friendly message per field, no matter which rule failed
const fieldMessage = (message) => ({
    "any.required": message,
    "any.only": message,
    "string.base": message,
    "string.empty": message,
    "string.min": message,
    "string.max": message,
    "number.base": message,
    "number.min": message,
    "number.max": message,
});

const validateProduct = (product) => {
    const schema = Joi.object({
        name: Joi.string().trim().min(3).max(80).required().messages(fieldMessage("Item title must be 3 to 80 characters")),
        brand: Joi.string().trim().min(2).max(40).required().messages(fieldMessage("Brand must be 2 to 40 characters")),
        price: Joi.number().min(1).max(5000).required().messages(fieldMessage("Price must be between $1 and $5,000")),
        size: Joi.string().trim().min(1).max(20).required().messages(fieldMessage("Size is required (20 characters max)")),
        condition: Joi.string()
            .valid(...conditions)
            .required()
            .messages(fieldMessage("Pick a condition")),
        category: Joi.string()
            .valid(...categories)
            .required()
            .messages(fieldMessage("Pick a category")),
        description: Joi.string().trim().allow("").max(500).messages(fieldMessage("Description must be 500 characters or less")),
    });

    return schema.validate(product);
};

// ids in the URL are MongoDB ids (24 letters/numbers), e.g. /api/products/6753f1c2a9b8e4d2c1f0a123
const validateId = (id) => {
    return Joi.string().hex().length(24).required().messages(fieldMessage("That listing id isn't valid")).validate(id);
};

// ---------- Routes ----------

// GET all products (newest listings last, like before)
// optional filters:  /api/products?category=apparel   /api/products?category=gear   /api/products?featured=true
app.get("/api/products", async (req, res) => {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.featured === "true") filter.featured = true;

    try {
        const products = await Product.find(filter).sort({ createdAt: 1, _id: 1 });
        res.json(products);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Couldn't load the listings" });
    }
});

// GET one product by its id
app.get("/api/products/:id", async (req, res) => {
    const idCheck = validateId(req.params.id);
    if (idCheck.error) {
        res.status(400).json({ error: idCheck.error.details[0].message });
        return;
    }

    const product = await Product.findById(idCheck.value);

    if (!product) {
        res.status(404).json({ error: "Product not found" });
        return;
    }

    res.json(product);
});

// POST a new listing (sent as form data with a photo named "img") - saved to MongoDB
app.post("/api/products", uploadPhoto, async (req, res) => {
    const result = validateProduct(req.body);

    if (result.error) {
        console.log("Error in validation:", result.error.details[0].message);
        removeUpload(req.file);
        res.status(400).send(result.error.details[0].message);
        return;
    }

    if (!req.file) {
        res.status(400).send("Add a photo of your item");
        return;
    }

    // result.value has the trimmed strings and price as a real number
    const listing = result.value;

    const product = new Product({
        name: listing.name,
        brand: listing.brand,
        price: listing.price,
        size: listing.size,
        condition: listing.condition,
        category: listing.category,
        featured: false,
        description: listing.description || "",
        img: `images/uploads/${req.file.filename}`,
    });

    try {
        const saved = await product.save();
        res.status(200).send(saved);
    } catch (err) {
        console.log(err);
        removeUpload(req.file);
        res.status(500).send("The listing couldn't be saved. Try again.");
    }
});

// PUT (edit) a listing - same Joi rules as POST; the photo is optional (leave it out to keep the current one)
app.put("/api/products/:id", uploadPhoto, async (req, res) => {
    const idCheck = validateId(req.params.id);
    if (idCheck.error) {
        removeUpload(req.file);
        res.status(400).send(idCheck.error.details[0].message);
        return;
    }

    const result = validateProduct(req.body);

    if (result.error) {
        console.log("Error in validation:", result.error.details[0].message);
        removeUpload(req.file);
        res.status(400).send(result.error.details[0].message);
        return;
    }

    const product = await Product.findById(idCheck.value);

    if (!product) {
        removeUpload(req.file);
        res.status(404).send("The listing you wanted to edit is no longer available");
        return;
    }

    const listing = result.value;
    const oldImg = product.img;

    product.name = listing.name;
    product.brand = listing.brand;
    product.price = listing.price;
    product.size = listing.size;
    product.condition = listing.condition;
    product.category = listing.category;
    product.description = listing.description || "";

    // swap in the new photo if one was sent
    if (req.file) product.img = `images/uploads/${req.file.filename}`;

    try {
        const saved = await product.save();
        if (req.file) removeListingPhoto(oldImg);
        res.status(200).send(saved);
    } catch (err) {
        console.log(err);
        removeUpload(req.file);
        res.status(500).send("Your changes couldn't be saved. Try again.");
    }
});

// DELETE a listing - removed from MongoDB
app.delete("/api/products/:id", async (req, res) => {
    const idCheck = validateId(req.params.id);
    if (idCheck.error) {
        res.status(400).send(idCheck.error.details[0].message);
        return;
    }

    const product = await Product.findByIdAndDelete(idCheck.value);

    if (!product) {
        res.status(404).send("The listing you wanted to delete is no longer available");
        return;
    }

    removeListingPhoto(product.img);
    res.status(200).send(product);
});

app.listen(port, () => {
    console.log(`Cola Clothes API running on port ${port}`);
});
