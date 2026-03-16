const router=require("express").Router();
const {addToCart,getCart}=require("../controllers/cartController")
const {protect}=require("../middleware/authMiddleware")
router.post("/addToCart",protect,addToCart);
router.get("/getCart",protect,getCart);



module.exports=router;