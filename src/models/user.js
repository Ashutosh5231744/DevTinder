const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 20,
      trim: true,
    },

    lastName: {
      type: String,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Invalid email address");
        }
      },
    },

    age: {
      type: Number,
      min: 18,
      max: 60,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    skills: {
      type: [String],
      default: ["javascript", "html", "css"],
    },

    about: {
      type: String,
      default: "Software Developer",
      trim: true,
    },

    photoUrl: {
      type: String,
      default:
        "https://img.freepik.com/premium-photo/software-engineer-digital-avatar-generative-ai_934475-8997.jpg?w=360",
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
    },

    dob: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);


// 🔐 Generate JWT Token
userSchema.methods.getJWT = async function () {
  const user = this;

  const token = jwt.sign(
    { userId: user._id },
    "dev@tinder$7800",
    { expiresIn: "1d" }
  );

  return token;
};


// 🔑 Validate Password
userSchema.methods.validatepassword = async function (passwordInput) {
  const user = this;

  const isPasswordValid = await bcrypt.compare(passwordInput, user.password);

  return isPasswordValid;
};


module.exports = mongoose.model("User", userSchema);