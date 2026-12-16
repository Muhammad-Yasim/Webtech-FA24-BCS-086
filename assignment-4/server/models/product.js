const mongoose=require("mongoose");

//_id is the product code (m1,w1,d1...) so the frontend can ask for /api/products/d1
const productSchema=new mongoose.Schema({
    _id:String,
    name:{type:String,required:true,trim:true},
    price:{type:Number,required:true,min:0},
    category:{type:String,required:true,enum:["men","women"]},
    color:{type:String,required:true},
    sizes:[String],
    image:{type:String,required:true}
});

module.exports=mongoose.model("Product",productSchema);
