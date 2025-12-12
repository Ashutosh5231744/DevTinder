
const mongoose=require('mongoose');

const userSchema= new mongoose.Schema({
   firstName:{
    type:String
   },
   LastName:{
    type:String
   },
   Dob:{
    type:Number
   },
   password:{
    type:String,
    
   },
   
})

 
 module.exports=mongoose.model("User",userSchema);
