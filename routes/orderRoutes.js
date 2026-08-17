const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

/* Buy Now */

router.post("/", async(req,res)=>{

    try{

        const order = new Order(req.body);

        await order.save();

        res.status(201).json({
            message:"Proceed to Checkout"
        });

    }catch(err){

        console.log(err);

        res.status(500).json({
            message:"Server Error"
        });

    }

});

/* Checkout */

router.post("/checkout", async(req,res)=>{

    try{

        const {

            name,
            email,
            phone,
            address,
            city,
            pincode,
            payment

        } = req.body;

        const order = await Order.findOne().sort({createdAt:-1});

        if(!order){

            return res.status(404).json({
                message:"No product selected"
            });

        }

        order.customerName = name;
        order.email = email;
        order.phone = phone;
        order.address = address;
        order.city = city;
        order.pincode = pincode;
        order.payment = payment;
        order.status = "Confirmed";

        await order.save();

        res.json({

            message:"Order Placed Successfully"

        });

    }catch(err){

        console.log(err);

        res.status(500).json({

            message:"Server Error"

        });

    }

});

module.exports = router;