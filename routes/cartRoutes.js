const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

// Add to Cart
router.post("/", async (req, res) => {

    try {

        const cartItem = new Cart(req.body);

        await cartItem.save();

        res.status(201).json({
            message: "Product Added To Cart"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

// Get Cart
router.get("/", async (req, res) => {

    const items = await Cart.find();

    res.json(items);

});

// Delete Cart Item
router.delete("/:id", async (req, res) => {

    await Cart.findByIdAndDelete(req.params.id);

    res.json({
        message: "Deleted"
    });

});

module.exports = router;