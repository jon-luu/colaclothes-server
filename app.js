const express = require("express");
const cors = require("cors");
const multer = require("multer");
const Joi = require("joi");
const fs = require("fs");
const path = require("path");
const products = require("./data/products");

const app = express();
const port = process.env.PORT || 3001;

// let the React site (on GitHub Pages) request data from this server
app.use(cors());
app.use(express.json());

// serves public/index.html at "/" and the product photos at /images/...
app.use(express.static("public"));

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
        _id: Joi.allow(""),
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

// ids in the URL (/api/products/3) must be whole numbers 1 or higher
const validateId = (id) => {
    return Joi.number().integer().min(1).required().messages(fieldMessage("Listing id must be a whole number")).validate(id);
};

// ---------- Routes ----------

// GET all products
// optional filters:  /api/products?category=apparel   /api/products?category=gear   /api/products?featured=true
app.get("/api/products", (req, res) => {
    let results = products;

    if (req.query.category) {
        results = results.filter((product) => product.category === req.query.category);
    }

    if (req.query.featured === "true") {
        results = results.filter((product) => product.featured);
    }

    res.json(results);
});

// GET one product by its id:  /api/products/3
app.get("/api/products/:id", (req, res) => {
    const idCheck = validateId(req.params.id);
    if (idCheck.error) {
        res.status(400).json({ error: idCheck.error.details[0].message });
        return;
    }

    const product = products.find((p) => p._id === idCheck.value);

    if (!product) {
        res.status(404).json({ error: "Product not found" });
        return;
    }

    res.json(product);
});

// POST a new listing (sent as form data with a photo named "img")
app.post("/api/products", uploadPhoto, (req, res) => {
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

    const product = {
        _id: Math.max(0, ...products.map((p) => p._id)) + 1,
        name: listing.name,
        brand: listing.brand,
        price: listing.price,
        size: listing.size,
        condition: listing.condition,
        category: listing.category,
        featured: false,
        description: listing.description || "",
        img: `images/uploads/${req.file.filename}`,
    };

    products.push(product);
    res.status(200).send(product);
});

// PUT (edit) a listing:  /api/products/3
// same Joi rules as POST; the photo is optional - leave it out to keep the current one
app.put("/api/products/:id", uploadPhoto, (req, res) => {
    const idCheck = validateId(req.params.id);
    if (idCheck.error) {
        removeUpload(req.file);
        res.status(400).send(idCheck.error.details[0].message);
        return;
    }

    const product = products.find((p) => p._id === idCheck.value);

    if (!product) {
        removeUpload(req.file);
        res.status(404).send("The listing you wanted to edit is no longer available");
        return;
    }

    const result = validateProduct(req.body);

    if (result.error) {
        console.log("Error in validation:", result.error.details[0].message);
        removeUpload(req.file);
        res.status(400).send(result.error.details[0].message);
        return;
    }

    const listing = result.value;

    product.name = listing.name;
    product.brand = listing.brand;
    product.price = listing.price;
    product.size = listing.size;
    product.condition = listing.condition;
    product.category = listing.category;
    product.description = listing.description || "";

    // swap in the new photo if one was sent
    if (req.file) {
        removeListingPhoto(product.img);
        product.img = `images/uploads/${req.file.filename}`;
    }

    res.status(200).send(product);
});

// DELETE a listing:  /api/products/3
app.delete("/api/products/:id", (req, res) => {
    const idCheck = validateId(req.params.id);
    if (idCheck.error) {
        res.status(400).send(idCheck.error.details[0].message);
        return;
    }

    const product = products.find((p) => p._id === idCheck.value);

    if (!product) {
        res.status(404).send("The listing you wanted to delete is no longer available");
        return;
    }

    const index = products.indexOf(product);
    products.splice(index, 1);
    removeListingPhoto(product.img);

    res.status(200).send(product);
});

app.listen(port, () => {
    console.log(`Cola Clothes API running on port ${port}`);
});
