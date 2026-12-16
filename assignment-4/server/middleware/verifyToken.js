const jwt=require("jsonwebtoken");

//custom middleware: lets the request through only if it has a valid login token
//the browser sends the token in the header "Authorization: Bearer <token>"
const verifyToken=(req,res,next)=>{
    const authHeader=req.headers.authorization;
    const token=authHeader&&authHeader.split(" ")[1];
    if(!token){
        return res.status(401).json({error:"Please log in first."});
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.userId=decoded.userId;
        next();
    }catch(err){
        res.status(401).json({error:"Your login has expired. Please log in again."});
    }
};

module.exports=verifyToken;
