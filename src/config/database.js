
const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://NmasteNode:wB5PqCn3yCUbHAeM@nmastenode.wmuoerz.mongodb.net/devtinder"
  );
};

module.exports=connectDB


