const express=require('express');
const validator=require('validator')
const bcrypt=require('bcrypt');

 const connectDB=require('./config/database')
 const app=express();
 const {signupValidator}=require('./utils/validation')

 
 connectDB()
  .then(() => {
    console.log("Database connection established....");
    app.listen(3333,()=>{
  console.log(" Server is running on port 3333");
})
  })
  .catch((err) => {
    console.error("Database connection failed:", err.message);
  });



const User=require('./models/user');
const cookieParser = require('cookie-parser');
const jwt=require('jsonwebtoken');
const { userAuth } = require('./middleware/auth');
 app.use(express.json());
 app.use(cookieParser())

app.post("/signup", async (req,res)=>{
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
app.patch("/update/:id",async(req,res)=>{
   try{
    const updatedUser= await User.findByIdAndUpdate(req.params.id
      ,req.body,
      {new:true},
      
    )

     res.send(updatedUser)
   }catch(err){
     res.status(500).send(err.message)
   }
})


  app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });

    if (!user) {
      throw new Error(" invalid email");
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
     
      throw new Error("password is not correct ");
    }
     const token=jwt.sign({userId:user._id},"dev@tinder$7800",{expiresIn:"1h"})
      console.log(token)

      res.cookie("token",token,{ expires: new Date(Date.now() + 8 * 3600000)})

    res.send("login successfully");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.get("/profile" ,userAuth , async(req,res)=>{
     try{
      const user=req.user;
      res.send(user)
     }catch(err){
       res.status(401).send(err.message)
     }
})

app.post("/sendingconnection",userAuth,async(req,res)=>{
  const user=req.user
  try{
    
    
    console.log("sending follow request")
    res.send(  user.firstName+ "  started following you")

  }catch(err){
    res.status(401).send(err.message)
  }
})

  


// geting user by its password 

// app.get("/user",async(req,res)=>{
//   const userpassword=req.body.password
//      try{
//        const user= await User.findOne({password:userpassword})
//        if(!user){
//         res.status(404).send("user not found")
//        }else{
//         res.send(user)
//        }
//      }
//      catch(err){
//       res.status(500).send("internalserver error")
//      }

// })

 


// app.get("/user",(req,res)=>{
//   res.send("this is a get request from the rought /user")
// })

// app.post("/user",(req,res)=>{
//   res.send({
//     firstname:"Ashutosh ",
//     Lastanme:"singh",
//     company :"NmasteTech",
//     role:"Senior Software Developer At Namstetech"
//   })
// })

// app.delete("/user",(req,res)=>{
//   res.send("this is  delete request and it delete the data  from the rought /user")
// })



//  This is from Epesode number 3
// app.use("/test0",(req,res)=>{
//   res.send("hello from the Server printing test0")
// })
// app.use("/test1",(req,res)=>{
//   res.send("hello from the Server printing test1")
// })
// app.use("/test2",(req,res)=>{
//   res.send("hello from the Server printing test2")
// })
// app.use("/test3",(req,res)=>{
//   res.send("hello from the particular rought test3")
// })
// app.use("/",(req,res)=>{
//   res.send("hello from the particular rought")
// })
// note that order of rought matter a lots here if we put "/" rought at the top all other rought will be ignored


// example of Mutiple Rought handeler 

// app.use("/user",(req,res,next)=>{
//   console.log("Rought 1")
 
//   res.send("response 1") 
//   next();
  
// },(req,res)=>{
//   console.log("rought 2 ")
//   res.send("respnse 2")
// })

 // This will not work As expected beacause response has already been sent in the first Handler And we can not send the response Twice at the same rought 

//  app.use("/user",(req,res,next)=>{
//   console.log("Rought 1")
//   next();
 
//   res.send("response 1") 
  
  
// },(req,res)=>{
//   console.log("rought 2 ")
//   res.send("respnse 2")
// })

//1️⃣ Jab /user route hit hota hai, pehle wala function run hota hai
// 2️⃣ Wo console.log("Rought 1") print karta hai
// 3️⃣ Fir wo next() call karta hai → matlab ab doosra function chala do
// 4️⃣ Doosra function console.log("Rought 2") print karta hai
// 5️⃣ Doosra function hi response send karta hai: res.send("response 2")
// 6️⃣ First function ka res.send("response 1") kabhi run nahi hota, kyunki response already send ho chuka hota hai

//  app.use("/user",(req,res,next)=>{
//   console.log("Rought 1")
//   next();
  
// },(req,res,next)=>{
//   console.log("rought 2 ")
//   next();
// },(req,res,next)=>{
//   console.log("rought number 3")
//   next();
// },(req,res,next)=>{
//   console.log("roght number 4")
//   next();
// },(req,res,next)=>{
//   console.log("rought number 5")
//   res.send("response 5")
// })


// app.get("/admin/getinformation",(req,res)=>{
//   const token="xyz";
//   const isAdmin=token==="xyz";
//   if(isAdmin){
//     res.send("this  is the admin information you are loking for ")
//   }
//   else{
//     res.status(401).send("you are not authorized to access this information")
//   }
  
// })

// app.get("/admin/deletedinformation",(req,res)=>{
//   const token="xyz";
//   const isAdmin=token==="xyz";
//   if(isAdmin){
//     res.send("deleted inforamtion Succesfully")
//   }
//   else{
//     res.status(401).send("you are not authorized to access this information")
//   }
// })


//Impoetant Note :  For better code reusability and maintabity we ue midleware for aithentication and authorixation

// const {adminauth}=require('./middleware/auth');
// app.use("/admin",adminauth)

// app.get("/admin/getinformation",(req,res)=>{
//   res.send("this is the admin information you are loking for ")
// })
// app.get("/admin/deleteinformation",(req,res)=>{
//   res.send("this is the dleted information you are loking for ")
// })




