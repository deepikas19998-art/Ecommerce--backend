const User=require("../model/User");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const registerUser=async(req,res)=>{
try{
const {name,email,password} = req.body;
const hashPassword = await bcrypt.hash(password,10);
const temp={
    name,email,
    password:hashPassword
}
const user = await User.create(temp);
const token = await jwt.sign({user:user},process.env.SECRET_KEY,{expiresIn:"id"} )
res.send({
    msg:"successfully registered",
    user,
    token:token
})

}catch(err){
    console.log(err,"error due to creation of user")
    res.status(500).send({msg: "internal server error"})
}
}


const loginUser=async(req,res)=>{
try{
const {email,password} = req.body;

const user = await User.findOne({email})
const verifyPassword = await bcrypt.compare(password,user.password);

if (!verifyPassword){
const token = await jwt.sign({user:user},process.env.SECRET_KEY,{expiresIn:"id"} )
res.send({
    msg:"successfully registered",
    user,
    token:token
})

}

}catch(err){
    console.log(err,"error due to creation of user")
    res.status(500).send({msg: "internal server error"})
}
}

module.exports={registerUser,loginUser}