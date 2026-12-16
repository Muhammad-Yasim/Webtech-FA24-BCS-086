const mongoose=require("mongoose");

//every order belongs to the user who placed it
const orderSchema=new mongoose.Schema({
    user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
    items:[{
        product:{type:String,ref:"Product",required:true},
        name:String,
        price:Number,
        size:String,
        qty:Number
    }],
    customer:{
        firstName:String,
        lastName:String,
        email:String,
        phone:String,
        address:String,
        city:String,
        postal:String
    },
    shipping:Number,
    total:Number,
    createdAt:{type:Date,default:Date.now}
});

module.exports=mongoose.model("Order",orderSchema);
