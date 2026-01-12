const express=require('express');
const AuthRouter=express.Router();
const bcrypt=require('bcrypt')
const User=require('../models/user')
const validator=require('validator')
 const {signupValidator}=require('../utils/validation')
 
 

AuthRouter.post("/signup", async (req,res)=>{
     try{
      signupValidator(req)
        const { firstName, LastName, email, password } = req.body;
      const Hashpassword= await bcrypt.hash(password,10);
      console.log(Hashpassword);
         const user= new User({
        firstName,
        LastName,
        email,
        password:Hashpassword,
      })
       await user.save()
       res.send("User register succesfully")
     }
     catch(err){
      res.status(500).send(err.message)
     }
    
})
 AuthRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });

    if (!user) {
      throw new Error(" invalid email");
    }

    const passwordMatch = await user.validatepassword(password)


    if (!passwordMatch) {
     
      throw new Error("password is not correct ");
    }
     const token=await user.getJWT();
      console.log(token)

      res.cookie("token",token,{ expires: new Date(Date.now() + 8 * 3600000)})

    res.send("login successfully");
  } catch (err) {
    res.status(500).send(err.message);
  }
});
AuthRouter.post("/logout",async (req,res)=>{
    res.cookie("token",null),{
      expires:new date(Date.now())

    }
    res.send("logout Succesfully")
})



module.exports=AuthRouter;