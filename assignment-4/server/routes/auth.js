const express=require("express");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const User=require("../models/user");

const router=express.Router();
const emailPattern=/^[\w.+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

//a signed token that holds the user's id, valid for 1 day
const issueToken=user=>jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"1d"});

//what register and login send back (never the password hash)
const authData=user=>({token:issueToken(user),user:{name:user.name,email:user.email}});

//POST /api/auth/register  body: {name,email,password}
router.post("/register",async(req,res)=>{
    const {name,email,password}=req.body||{};
    if(!name||!email||!password){
        return res.status(400).json({error:"Name, email and password are required."});
    }
    const cleanEmail=String(email).trim().toLowerCase();
    if(!emailPattern.test(cleanEmail)){
        return res.status(400).json({error:"Please enter a valid email address."});
    }
    if(String(password).length<6){
        return res.status(400).json({error:"Password must be at least 6 characters."});
    }
    if(await User.findOne({email:cleanEmail})){
        return res.status(409).json({error:"An account with this email already exists."});
    }
    const passwordHash=await bcrypt.hash(String(password),10);
    const user=await User.create({name,email:cleanEmail,passwordHash});
    res.status(201).json({data:authData(user)});
});

//POST /api/auth/login  body: {email,password}
router.post("/login",async(req,res)=>{
    const {email,password}=req.body||{};
    if(!email||!password){
        return res.status(400).json({error:"Email and password are required."});
    }
    const user=await User.findOne({email:String(email).trim().toLowerCase()});
    const validPassword=user&&await bcrypt.compare(String(password),user.passwordHash);
    if(!validPassword){
        return res.status(401).json({error:"Invalid email or password."});
    }
    res.status(200).json({data:authData(user)});
});

module.exports=router;
