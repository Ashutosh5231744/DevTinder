const express=require('express')
const requestRouter=express.Router();
const { userAuth } = require('../middleware/auth');


requestRouter.post("/sendingconnection",userAuth,async(req,res)=>{
  const user=req.user
  try{
    
    
    console.log("sending follow request")
    res.send(  user.firstName+ "  started following you")

  }catch(err){
    res.status(401).send(err.message)
  }
})

module.exports=requestRouter;
