const {loginUser,registerUser}=require("../controllers/authController");



const route=require ("express").Router();

route.post("login",loginUser)

route.post("signup",registerUser)


module.exports=route;