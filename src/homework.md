
-creat a Reposetry
-Initialized the reposetry
-What is node Modules and package.json , package_lock.json
-install express
-creat a server 
-Listen on a port 
-Write a Request Handeler with /test1, /test2, /test3
-install nodemon and update Script 
-What are dependences 
-What is the diffreance between (^ vs ~)
-What is major ,minor ,patch  in any version of dependency 
-Handaling mMutltiple Rought Handler 
-using next()  function
-play with code by using multiple Rought handler 
-What is Middle ware and what is request handler 
-what is the diffreance between app.use and app.all
-Learn How Express js excute the code of node js behind the seen
-writng Auhentication  middle ware for "/admin"  for "admin/getalldata"  and "admin/deletealldata"  
-what is eror handling any this concept is used 
-creating a free cluster om mongodb offical website mongodb(atlas)
-installing a mongoose library 
-connect your Application to the Databse connection url "........"/devtinder
-call the connectDB function and connect the database before starting listing o port number 7777
-Create a userSchema and  user model 
-create An Api  for signup for Adding data into the database
-push some data from the postman
-error handling using tryh catch block 
-diffreance between json vs javascript 
-use express.json() middleware 
-make your Api singup dynamic
-make an Api for /user for getting by a particuar emailID
-make an Api for /feed for getting all the users
-make an Api  for deleting an user 
-make an Api for findByid And update for a user 
-explore schematype option from the Mongoose website 
-Add required ,unique, min ,max lenght , Defalut value , trim
-create a custom   validator  function for gender 
-Add the timestamp for the userSchema
-Api level validation for put and signup level 
-explore the  validation npm library and use At Schema level and Api Level
-validate data into signup Api
-install bcrypt library from npm website 
-create passwordHash using a method called bcrypt.hash(password,10)  annd also console it 
-create An login Api 
-throw erroe by comapre passwod and checking valid email
-install cookies parser 
-just send a dummy cookie to the the user
-create a GET/POST Api and check if your cookies back 
-install the jsonwebtoken
-in login Api after email and password create anjwt token and send it to the user 
-read the cookies inside your profile Api and find the logged in the user 
-install cokies -parser
-just sending a dummy cookies to the user 
-create a get/profile Api and check if the get the cookies back 
-install jsonweb token 
-in login Api After after mai and password validaion create a jwt token and send it to the user in the form of User
-read the cookies inside your profile Api and find the logged user
-user Auth middleware
-using it in postApi and create another api of /sendingconnection  and use UserAuth
-create userSchema method for getjwt()
-create userSchema method for compare password (password from the user)
-explore the tinder Website 
-lists the All Api
-Explore the Documentation
-making an Router Folder
-making Auth.profile,request.js files inside it 
-writing the Routers for AuthRouter,profileRouter,requestrouter code 
-and after exporting it import it into the app.js file 
















const express=require('express')
const app=express();

app.use("/user",(req,res,next)=>{
  console.log("this is the 1 console")
  //res.send("Response 1)
  next();
},(req,res,next)=>{
  console.log("This is the second console")
  //res.send("Response2")
  next();
},(req,res)=>{
  console.log("this is the third response)
  res.send("Response 3)
})


app.listen(77777,()=>{
  console.log("server is listening on port number 7777")
})


Remember This Line

 (req, res, next) + next() → Middleware

(req, res) + res.send() → Final Request Handler

// example for getting And delted data after authentication for each any every Rought 
app.use("/admin/getalldata",(req,res)=>{
  // checking Authenctication First for Valid User
  const token="xyz"
  const isAutorization=token==="xyz"
  if(isAutorization){
    res.send("Data Send Sucesfully")
  }else{
    res.status(401).send("not a valid user")
  }
})

app.use("/admin/Deletealldata",(req,res)=>{
  // checking Authenctication First for Valid User
  const token="xyz"
  const isAutorization=token==="xyz"
  if(isAutorization){
    res.send("Data  Deleted  Sucesfully")
  }else{
    res.status(401).send("not a valid user")
  }
})



2 way for MAking A global Miiddle ware for checkig the valid user(Authentication) for any rought 

app.use("/admin",(req,res,next)=>{
  const token="xyz"
  const isAutorization=token==="xyz"
  if(!isAutorization){
    res.status(401).send("not a valid user")

  }else{
    next();
  }

})

app.use("/admin/getalldata",(req,res)=>{
  res.send("data send Successfully")
})
app.use("/admin/Deletealldata",(req,res)=>{
  res.send("Data deleted Successfully)
})

// this is the code ok making a coonection of databse in your system but make sure this is not the correct way to do this
const mongoose=require('mongoose')
const connectDB  =  async()=>{
   await mongoose.connect
    ( "mongodb+srv://NmasteNode:wB5PqCn3yCUbHAeM@nmastenode.wmuoerz.mongodb.net/devtinder")

}
connectDB()
.then(()=>{
  console.log("Database connection esatablised sucessfully")
})
.catch((err)=>{
  console.log("database coonection not esatablized")
})

 const mongoose=require('mongoose')
  const userSchema=new mongoose.Schema({
    firstName:{
      type:String
    },
    lastName:{
      type:String
    },
    age:{
      type:Number
    }


 })
 module.exports= mongoose.model("User",userSchema)

// This code is hardcoded by user it self 
 app.post("/signup", async(req,res)=>{
  try{
    const user = new User({
    firstName: "Ashutosh",
    lastName: "Singh",
    age: 22
});

    await user.save()
    res.send("data Added sucessfully")
  }catch(err){
    res.status(500).send("something went woring")
  }

   

    
 })


// The code is send by the user from the fake fornted(postman)
 app.use(express.json())
 app.post("/signup",async(req,res)=>{
    const user=new User(req.body)
    try{
      await user.save()
      res.send("data save succesfully")
    }catch(err){
      res.status(500).send("something went wrong")
    }
 })

// This code is for the geting the the users from the emailID 
app.get("/user",(req,res)=>{
  const userEmail=req.body.emailID
  try{
        const users= await User.find({emailID:userEmail})
  if(users.lenght===0){
    res.status(401).send("user is not found")
  }else{
    res.send(users)
  }
  }catch(err){
    res.status(401).send("something went wrong")
  }
  

})

// getting all the data 
app.get("/feed",async (req,res)=>{
  try{
    const users=await User.find({})
    res.send(users)

  }catch(err){
    res.status(500).send("something went wrong")
  }

})
// getting the Data by EmailId 
app.get("/user",async (req,res)=>{
  const useremail=req.body.emailID
  try{
    const users= await user.findone({emailId:useremail})
     if(!users){
       res.status(401).send("userEmail not found")
     }
     res.send("user found by emailID")

  }catch(err){
    res.status(500).send("something went wrong")
  }
})

// deleting the data by particular id 
app.delete("/user" , async (req,res)=>{
  const userId= req.body.UserID
  try{
    const users= await User.findByIdAndDelete(userId)
    if(!users){
      res.status(404).send("not found user to delete")
    }
    res.send(users)

  }catch(err){
    res.status(500).send("something went wrong")
  }
})