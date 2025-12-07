const express=require('express');
const app=express();
app.use("/test0",(req,res)=>{
  res.send("hello from the Server printing test0")
})
app.use("/test1",(req,res)=>{
  res.send("hello from the Server printing test1")
})
app.use("/test2",(req,res)=>{
  res.send("hello from the Server printing test2")
})
app.use("/test3",(req,res)=>{
  res.send("hello from the particular rought test3")
})

app.use((req,res)=>{
  res.send("hello from the particular rought")
})



app.listen(7777,()=>{
  console.log(" Server is running on port 7777");
})