const express=require("express");
const Product=require("../models/product");

const router=express.Router();

//GET /api/products  all products
router.get("/",async(req,res)=>{
    const products=await Product.find();
    res.status(200).json({data:products});
});

//GET /api/products/:id  one product, 404 if that id does not exist
router.get("/:id",async(req,res)=>{
    const product=await Product.findById(req.params.id);
    if(!product){
        return res.status(404).json({error:"Product not found."});
    }
    res.status(200).json({data:product});
});

module.exports=router;
