const mongoose = require("mongoose");

const cartSchema =new mongoose.Schema({
    items:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"Product"
            },
            quantity:Number
        }
    ],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
})

const Cart=mongoose.model("Cart",cartSchema);
module.exports=Cart;