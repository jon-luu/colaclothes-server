const mongoose = require("mongoose");

// what every listing saved in MongoDB looks like
// (Joi in app.js checks the data before it gets here)
const productSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        brand: { type: String, required: true },
        price: { type: Number, required: true },
        size: { type: String, required: true },
        condition: { type: String, required: true },
        category: { type: String, required: true },
        featured: { type: Boolean, default: false },
        description: { type: String, default: "" },
        // every listing needs a picture, e.g. "images/uploads/1733500000000-jacket.jpg"
        img: { type: String, required: true },
    },
    { timestamps: true }
);

// this creates a Product class in our app (saved in the "products" collection)
const Product = mongoose.model("Product", productSchema);

module.exports = Product;
