const router=require ("express").Router();
const {getProducts,createProduct}=require("../controllers/productController");
const{protect,admin}=require("../middleware/authMiddleware")

router.get("/get-product",getProducts);

router.post("/create-product",protect,admin,createProduct)


module.exports=router;