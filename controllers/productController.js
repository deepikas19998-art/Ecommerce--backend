const getProducts=async(req,res)=>{

    try{
        const products = await Product.find();
        return res.status(200).send({
            msg:"successfully fetch the data",
            data:products
        })

    }catch(err){
        console.log(err,"due to fetch data")
    }
}

const createProduct=async(req,res)=>{
    try{
       const data =req.body;
       const result =await Product.create(data);
       return res.status(201).send({
        msg:"successfully created",
        data:result
       })
    }catch(err){
        console.log(err,"due to create product")
        return res.status(500).send({msg:"internal server error"})
    }
}


module.exports={getProducts,createProduct}