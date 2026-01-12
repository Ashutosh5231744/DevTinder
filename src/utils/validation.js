
const validator=require('validator');
const signupValidator=(req)=>{
      const {firstName,LastName,email,password}=req.body;
      if(!firstName || !LastName){
        throw new Error("firstName and LastName are required")
      }
      if(!validator.isEmail(email)){
        throw new Error("Email is not valid")
      }
      if(!validator.isStrongPassword(password)){
        throw new Error("password is not Strong")
      }

}


module.exports={
  signupValidator,
}