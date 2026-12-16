//run with: npm run seed
//empties the products collection and fills it with the 11 products the shop sells
require("dotenv").config();
const mongoose=require("mongoose");
const Product=require("./models/product");

const products=[
    {_id:"m1",name:"MEN EMBROIDERED SWEATSHIRT",price:2990,category:"men",color:"GREY",sizes:["S","M","L","XL"],image:"images/men-card-1.webp"},
    {_id:"m2",name:"MEN QUILTED ZIPPER JACKET",price:4490,category:"men",color:"NAVY",sizes:["S","M","L","XL"],image:"images/men-card-2.webp"},
    {_id:"m3",name:"MEN TEXTURED SWEATSHIRT",price:2790,category:"men",color:"BROWN",sizes:["S","M","L","XL"],image:"images/men-card-3.webp"},
    {_id:"m4",name:"MEN OMBRE GRAPHIC SWEATSHIRT",price:3290,category:"men",color:"RUST",sizes:["S","M","L","XL"],image:"images/men-card-4.webp"},
    {_id:"m5",name:"MEN BASEBALL JACKET",price:4990,category:"men",color:"GREY",sizes:["S","M","L","XL"],image:"images/men-card-5.webp"},
    {_id:"w1",name:"WOMEN BALLOON SLEEVE SWEATSHIRT",price:2590,category:"women",color:"WHITE",sizes:["XS","S","M","L"],image:"images/women-card-1.jpg"},
    {_id:"w2",name:"WOMEN RIB KNIT TOP",price:2290,category:"women",color:"CHARCOAL",sizes:["XS","S","M","L"],image:"images/women-card-2.webp"},
    {_id:"w3",name:"WOMEN STRAIGHT FIT JEANS",price:3490,category:"women",color:"BLUE",sizes:["26","28","30","32"],image:"images/women-card-3.webp"},
    {_id:"w4",name:"WOMEN TIE-DYE SHIRT",price:2990,category:"women",color:"OLIVE",sizes:["XS","S","M","L"],image:"images/women-card-4.webp"},
    {_id:"w5",name:"WOMEN CROPPED SWEATSHIRT",price:2490,category:"women",color:"BLACK",sizes:["XS","S","M","L"],image:"images/women-card-5.webp"},
    {_id:"d1",name:"STRAIGHT FIT DENIM",price:2349,category:"women",color:"WHITE",sizes:["26","28","30","32","34"],image:"images/pant-1.webp"}
];

const seed=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI,{serverSelectionTimeoutMS:5000});
        await Product.deleteMany({});
        await Product.insertMany(products);
        console.log(`Database seeded with ${products.length} products!`);
    }catch(err){
        console.error("Seeding failed (is MongoDB running?):",err.message);
    }
    await mongoose.disconnect();
};

seed();
