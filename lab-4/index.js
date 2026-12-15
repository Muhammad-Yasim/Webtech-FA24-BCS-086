const express=require("express");
const app=express();
const PORT=3000;

app.use(express.static("public"));

const products=[
    {id:1,name:"Laptop",price:85000,category:"Electronics"},
    {id:2,name:"Wireless Mouse",price:2500,category:"Electronics"},
    {id:3,name:"Mechanical Keyboard",price:7000,category:"Electronics"},
    {id:4,name:"Cotton Shirt",price:1500,category:"Clothing"},
    {id:5,name:"Denim Jeans",price:3500,category:"Clothing"},
    {id:6,name:"Clean Code",price:4000,category:"Books"}
];

app.get("/api/products",(req,res)=>{
    res.status(200).json(products);
});

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`);
});
