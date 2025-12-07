const express=require('express');
const app=express();

app.get("/user",(req,res)=>{
  res.send("this is a get request from the rought /user")
})

app.post("/user",(req,res)=>{
  res.send({
    firstname:"Ashutosh ",
    Lastanme:"singh",
    company :"NmasteTech",
    role:"Senior Software Developer At Namstetech"
  })
})

app.delete("/user",(req,res)=>{
  res.send("this is  delete request and it delete the data  from the rought /user")
})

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
app.use("/",(req,res)=>{
  res.send("hello from the particular rought")
})
// note that order of rought matter a lots here if we put "/" rought at the top all other rought will be ignored



app.listen(7777,()=>{
  console.log(" Server is running on port 7777");
})