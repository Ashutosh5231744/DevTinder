const express = require("express");
const AuthRouter = express.Router();
const bcrypt = require("bcrypt");

const User = require("../models/user");
const { signupValidator } = require("../utils/validation");

AuthRouter.post("/signup", async (req, res) => {
  try {

    signupValidator(req);

    const { firstName, lastName, email, password } = req.body;

    const Hashpassword = await bcrypt.hash(password, 10);

    const user = new User({
      firstName,
      lastName,
      email,
      password: Hashpassword,
    });

    await user.save();

    res.send("User registered successfully");

  } catch (err) {
    res.status(500).send(err.message);
  }
});

AuthRouter.post("/login", async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      throw new Error("Invalid email");
    }

    const passwordMatch = await user.validatepassword(password);

    if (!passwordMatch) {
      throw new Error("Password is not correct");
    }

    const token = await user.getJWT();

    res.cookie("token", token, {
      expires: new Date(Date.now() + 8 * 3600000),
    });

    res.send(user);

  } catch (err) {
    res.status(500).send(err.message);
  }
});

AuthRouter.post("/logout", async (req, res) => {
  try {

    res.cookie("token", null, {
      expires: new Date(Date.now()),
    });

    res.send("Logout Successfully");

  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = AuthRouter;