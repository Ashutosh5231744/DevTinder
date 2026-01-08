const jwt=require("jsonwebtoken");
const User=require("../models/user")
const userAuth= async(req,res,next)=>{
 try{
   const {token}=req.cookies;
   if(!token){
    throw Error("token  is missing in cookies ")
   }
   const decodedobj=await jwt.verify(token,"dev@tinder$7800");
  
   const {userId}=decodedobj;
   const user=await User.findById(userId);
   if(!user){
    throw new Error("User not found")
   }
   req.user=user;
   next();
 }catch(err){
  res.status(401).send("Error in Authentication"+ err.message)
 }
}

module.exports={userAuth}
