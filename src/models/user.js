
const mongoose=require('mongoose');
const validator=require('validator')
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');


const userSchema= new mongoose.Schema({
   firstName:{
    type:String,
    require:true,
    minlength:3,
    maxlength:20,
    _id:false,
   

   },
   

   
   LastName:{
    type:String
   },
   Dob:{
    type:Number
    
   },
   email:{
      type:String,
      require:true,
      unique:true,
      trim:true,

   },
   age:{
      type:Number,
      min:2,
      max:50,
   },
   password:{
    type:String,
    required:true,
    unique:true,
    validate(value){
      if(!validator.isStrongPassword(value)){
         throw new Error("password is not Strong")
      }
    }
    
   },

   Skills:{
      type:Array,
      default:["javascript,html,css"],  

   },
   About:{
      type:String,
      default:"software developer"
   },
   photoUrl:{
      type:String,
      default:"https://img.freepik.com/premium-photo/software-engineer-digital-avatar-generative-ai_934475-8997.jpg?w=360",

   },
   gender:{
      type:String,
      enum:["male","female","other"],
   },
  
   
}, {
   timestamps:true,
})
userSchema.methods.getJWT=async function(){
   const user=this;
    const token= await jwt.sign({userId:user._id},"dev@tinder$7800",{expiresIn:"1h"})
 return token;
}
userSchema.methods.validatepassword=async function(passwordInputbyuser){
   const user=this;
   const hashpassword=user.password;
   const ispasswordvalidate=await bcrypt.compare(passwordInputbyuser,hashpassword)
   return ispasswordvalidate;

}



 
 module.exports=mongoose.model("User",userSchema);
