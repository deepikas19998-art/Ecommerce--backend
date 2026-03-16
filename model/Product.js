const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
    name:String,
    price:Number,
    description:String,
    stock:Number
}, 
{
    timestamps:true
}
)

const product=mongoose.model("product", productSchema);
module.exports=product;