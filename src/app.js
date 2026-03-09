const express = require("express");
const validator = require("validator");
const bcrypt = require("bcrypt");
const connectDB = require("./config/database");

const User = require("./models/user");

const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const { userAuth } = require("./middleware/auth");

const cors = require("cors");

const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());

// CORS FIX
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Routers
const AuthRouter = require("./Routers/Auth.js");
const ProfileRouter = require("./Routers/profile.js");
const requestRouter = require("./Routers/request.js");

app.use("/", AuthRouter);
app.use("/", ProfileRouter);
app.use("/", requestRouter);

// Database connection
connectDB()
  .then(() => {
    console.log("Database connection established....");

    app.listen(3333, () => {
      console.log("Server is running on port 3333");
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err.message);
  });




  







  



