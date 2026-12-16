//custom middleware: prints every API request when its response is sent, e.g. "POST /api/auth/login 200 85ms"
const logger=(req,res,next)=>{
    const start=Date.now();
    res.on("finish",()=>{
        console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now()-start}ms`);
    });
    next();
};

module.exports=logger;
