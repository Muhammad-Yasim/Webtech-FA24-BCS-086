const express=require("express");
const Order=require("../models/order");
const Product=require("../models/product");
const verifyToken=require("../middleware/verifyToken");

const router=express.Router();
const SHIPPING=200;
const customerFields=["firstName","lastName","email","phone","address","city"];

//POST /api/orders  only for logged-in users, body: {items:[{id,size,qty}],customer:{...}}
router.post("/",verifyToken,async(req,res)=>{
    const {items,customer}=req.body||{};
    if(!Array.isArray(items)||items.length===0){
        return res.status(400).json({error:"Your bag is empty."});
    }
    const missing=customerFields.filter(field=>!customer||!customer[field]);
    if(missing.length>0){
        return res.status(400).json({error:`Missing delivery details: ${missing.join(", ")}.`});
    }
    //names and prices come from the database, never from the browser
    const orderItems=[];
    for(const item of items){
        const product=await Product.findById(String(item.id));
        const qty=Number(item.qty);
        if(!product){
            return res.status(400).json({error:`Product ${item.id} does not exist.`});
        }
        if(!product.sizes.includes(item.size)){
            return res.status(400).json({error:`Size ${item.size} is not available for ${product.name}.`});
        }
        if(!Number.isInteger(qty)||qty<1||qty>99){
            return res.status(400).json({error:`Quantity for ${product.name} must be between 1 and 99.`});
        }
        orderItems.push({product:product._id,name:product.name,price:product.price,size:item.size,qty});
    }
    const subtotal=orderItems.reduce((sum,item)=>sum+item.price*item.qty,0);
    const order=await Order.create({user:req.userId,items:orderItems,customer,shipping:SHIPPING,total:subtotal+SHIPPING});
    res.status(201).json({data:order});
});

//GET /api/orders  the logged-in user's own orders, newest first
router.get("/",verifyToken,async(req,res)=>{
    const orders=await Order.find({user:req.userId}).sort({createdAt:-1});
    res.set("Cache-Control","no-store");
    res.status(200).json({data:orders});
});

module.exports=router;
