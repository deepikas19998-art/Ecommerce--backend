const jwt = require("jsonwebtoken");
const user=require("../model/User");

const protect=async (req,res,next)=>{
const token = req.headers.authorization?.split(" ")[1];

if (!token){
    return res.status(401).json({
        msg:"no token"
    })
}

    const decoded = jwt.verify(token,process.env.SECRET_KEY);
    req.user= decoded;
    next();


};


const admin = (req,res,next)=>{
if(req.user.role == "admin") next();
else res.status(403).send({msg:"only admin can access"})
}

module.exports={protect,admin}