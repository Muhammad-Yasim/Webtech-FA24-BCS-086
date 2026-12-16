const mongoose=require("mongoose");

//only the bcrypt hash of the password is saved, never the password itself
const userSchema=new mongoose.Schema({
    name:{type:String,required:true,trim:true},
    email:{type:String,required:true,unique:true,lowercase:true,trim:true},
    passwordHash:{type:String,required:true},
    createdAt:{type:Date,default:Date.now}
});

module.exports=mongoose.model("User",userSchema);
