require("dotenv").config();
const path=require("path");
const express=require("express");
const mongoose=require("mongoose");
const logger=require("./middleware/logger");
const productsRouter=require("./routes/products");
const authRouter=require("./routes/auth");
const ordersRouter=require("./routes/orders");

const app=express();
const PORT=process.env.PORT||3000;

app.use(express.json());
app.use("/api",logger);

app.use("/api/products",productsRouter);
app.use("/api/auth",authRouter);
app.use("/api/orders",ordersRouter);

//any other /api route does not exist
app.use("/api",(req,res)=>{
    res.status(404).json({error:"API route not found."});
});

//the frontend (html, css, js, images) is served from the client folder
app.use(express.static(path.join(__dirname,"..","client")));

//any other page does not exist
app.use((req,res)=>{
    res.status(404).send("Page not found.");
});

//error handler, registered last. Express 5 also sends errors thrown in async routes here
app.use((err,req,res,next)=>{
    if(err.type==="entity.parse.failed"){
        return res.status(400).json({error:"Request body must be valid JSON."});
    }
    if(err.name==="ValidationError"){
        return res.status(400).json({error:err.message});
    }
    //two sign-ups with the same email at the same moment: the unique email index stops the second one
    if(err.code===11000){
        return res.status(409).json({error:"An account with this email already exists."});
    }
    console.error(err);
    res.status(500).json({error:"Something went wrong on the server."});
});

if(!process.env.MONGO_URI||!process.env.JWT_SECRET){
    console.error("MONGO_URI or JWT_SECRET is missing. Copy .env.example to .env first.");
    process.exit(1);
}

//connect to MongoDB first (stop waiting after 5 seconds if it is not running), then start listening
mongoose.connect(process.env.MONGO_URI,{serverSelectionTimeoutMS:5000})
    .then(()=>{
        console.log("Connected to MongoDB");
        app.listen(PORT,err=>{
            if(err){
                console.error(`Could not start the server: ${err.message}`);
                return process.exit(1);
            }
            console.log(`Server is running at http://localhost:${PORT}`);
        });
    })
    .catch(err=>{
        console.error("Could not connect to MongoDB (is it running?):",err.message);
        process.exit(1);
    });
