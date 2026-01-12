// Notes of Epiosode(9) of season 2

validation of data at Api level 
Making a utils folder in src and inside utils a validation.js file is aslo there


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
   ans  use in signup Api  importing first and 
   in try block write  signupValidator(req)









