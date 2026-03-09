const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async (req, res, next) => {
  try {

    const { token } = req.cookies;

    if (!token) {
      throw new Error("Token is missing");
    }

    const decodedObj = jwt.verify(token, "dev@tinder$7800");

    const { userId } = decodedObj;

    const user = await User.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    req.user = user;

    next();

  } catch (err) {
    res.status(401).send("Authentication Error: " + err.message);
  }
};

module.exports = { userAuth };