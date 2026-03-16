const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const {connect} = require("mongoose");
const userRouter = require("./routes/authRoutes");
const connectDB = require("./config/db");
const productRouter = require("./routes/productRoutes");
const cartRouter = require("./routes/cartRoutes");
const placeOrderRouter = require("./routes/orderRoutes");
const cors = require("cors");
const app=express();
app.use(cors({
    origin:["http://localhost:5173"]
}))

app.use(express.json());
app.use("/api/auth",userRouter); 
app.use("/api/product",productRouter);
app.use("/api/cart",cartRouter);
app.use("/api/order",placeOrderRouter);

app.listen(process.env.PORT,() => {
    connectDB();
    console.log(`server is running in ${process.env.PORT}`)
})