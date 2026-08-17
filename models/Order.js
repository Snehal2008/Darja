const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    productName: String,

    price: Number,

    image: String,

    quantity: Number,

    customerName: String,

    email: String,

    phone: String,

    address: String,

    city: String,

    pincode: String,

    payment: String,

    status:{
        type:String,
        default:"Pending"
    }

},{
    timestamps:true
});

module.exports = mongoose.model("Order",orderSchema);