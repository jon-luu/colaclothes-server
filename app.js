const express = require("express");
const cors = require("cors");
const products = require("./data/products");

const app = express();
const port = process.env.PORT || 3001;

// let the React site (on GitHub Pages) request data from this server
app.use(cors());

// serves public/index.html at "/" and the product photos at /images/...
app.use(express.static("public"));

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
    const product = products.find((p) => p._id === parseInt(req.params.id));

    if (!product) {
        res.status(404).json({ error: "Product not found" });
        return;
    }

    res.json(product);
});

app.listen(port, () => {
    console.log(`Cola Clothes API running on port ${port}`);
});
