const express=require('express');
const validator=require('validator')
const bcrypt=require('bcrypt');

 const connectDB=require('./config/database')
 const app=express();
//  const {signupValidator}=require('../utils/validation')

 




const User=require('./models/user');
const cookieParser = require('cookie-parser');
const jwt=require('jsonwebtoken');
const { userAuth } = require('./middleware/auth');
 app.use(express.json());
 app.use(cookieParser())


const AuthRouter = require("./Routers/Auth.js");
const ProfileRouter = require("./Routers/profile.js");
const requestRouter = require("./Routers/request.js");

app.use("/",AuthRouter);
app.use("/",ProfileRouter);
app.use("/",requestRouter)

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




  







  



