const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

/* GET ALL PRODUCTS */

router.get("/", async (req, res) => {

    try {

        const products = await Product.find();

        res.status(200).json(products);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* GET PRODUCT BY ID */

router.get("/:id", async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        res.json(product);

    } catch (err) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* ADD PRODUCT */

router.post("/", async (req, res) => {

    try {

        const { name, price, image, category, description, stock } = req.body;

        const product = new Product({
            name,
            price,
            image,
            category,
            description,
            stock
        });

        await product.save();

        res.status(201).json({
            message: "Product Added Successfully",
            product
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

module.exports = router;