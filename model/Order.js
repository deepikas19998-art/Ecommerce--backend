const mongoose=require("mongoose");


const orderSchema=new mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        },
        items:Array,
        totalPrice:Number,
        isDelivered:{
            type:Boolean,
            default:false
        },
        paymentMethod:{
            type:String,
            default:"COD"
        }

}
,{timestamps:true}

)


const Order=mongoose.model("Order",orderSchema)
module.exports=Order;