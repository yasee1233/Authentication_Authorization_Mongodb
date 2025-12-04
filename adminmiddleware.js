const jwt =require('jsonwebtoken');
module.exports =(req,res,next)=>{
    try{
      if(req.user.role !=="admin"){
        res.status(403).json({
            message:"Access Denied"
        });
        next();
      }
    }catch(error){
     res.status(400).json({message:'Invalid Token'})
    }
}