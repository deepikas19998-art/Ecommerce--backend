
const Cart = require("../model/Cart");
const placeOrder=async(req,res)=>{
    try{
        const cart = await Cart.findOne({user:req.user._id})

        const total=cart.items.reduce((sum,i)=>{
        sum+i.quantity
        },0)

        const order=await Order.create({
            user:req.user._id,
            items:cart.items,
            totalPrice:total
        })

        cart.items=[];
        await cart.save();
        return res.send(order)

    }catch(err){
        console.log(err);
    }
}


module.exports=placeOrder