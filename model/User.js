
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type:String,
    },

    email:{
        type:String,
        unique:true,
        required:true,
        lowercase:true
    },
    role:{
        type:String,
        enum:["user", "admin"],
        default:"user"
    },
    password:{
        type:String,
        required:true
    }
})

const userModel = mongoose.model("User",userSchema);

module.exports=userModel;