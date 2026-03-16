const addToCart=async(req,res)=>{
 try{

    const {productId,quantity}=req.body;
    let Cart =await Cart.findOne({user:req.user._id})
    if(!Cart){
        Cart = await Cart.create({
            user:req.user._id,
            items:[{
                product:productId,
                quantity
            }]
        })
    }
    else{
        Cart.items.push({
            product:productId,
                quantity
        })
        await Cart.save();
    }
    return res.status(200).send({msg:"product added to cart",data:Cart});
    



  } catch(err){
    console.log(err,"Error occurred while fetching cart details:");
    
  }
}



const getCart=async(req,res)=>{
  try{
const data = await Cart.findOne({user:req.user._id})
  } catch(err){
    console.log(err,"Error occurred while fetching cart details:");
  }
}

module.exports={addToCart,getCart}