const mongoose = require("mongoose");

const connect=async(URI)=>{
    try{
        await mongoose.connect(URI)
    }

catch(err){
    console.log(err,"due to connection with DB")
}
}

module.exports=connect;