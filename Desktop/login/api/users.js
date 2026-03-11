
import express from "express";
import Users from "../models/users.js";
//import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import crypto from "crypto";
import nodemailer from "nodemailer";
//import usersVerif_onchain from "../bridge/bridge.js";
import getTransporter from "../config/nodemailertest.js";
import {contract} from "../bridge/bchainService.js";

const router = express.Router();


// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    console.log("Signup route hit");
    console.log("Body:", req.body);

    let { name, email, password, dateOfBirth } = req.body;

    name = (name || "").trim();
    email = (email || "").trim().toLowerCase();
    password = (password || "").trim();

    if (!name || !email || !password || !dateOfBirth) {
      return res.status(400).json({
        status: "FAILED",
        message: "Empty input fields!",
      });
    }

    console.log("Checking for existing user...");
    const existingUser = await Users.findOne({ email });
    console.log("Existing user:", existingUser);

    if (existingUser) {
      return res.status(409).json({
        status: "FAILED",
        message: "Email already exists",
      });
    }
  
console.log("Hashing password...");
const hashedPassword = await bcrypt.hash(password, 10);

const verificationToken = crypto.randomBytes(32).toString("hex");

console.log("Saving new user...");
const newUser = new Users({
  name,
  email,
  password: hashedPassword,
  dateOfBirth,
  verified: true,
  verificationToken, 
    });
    await newUser.save();
    console.log("User Saved");
  console.log("Creating transporter...");
const transporter = await getTransporter();

console.log("Sending email...");
const info = await transporter.sendMail({
  from: '"Auth App" <maddison53@ethereal.email>',
  to: email,
  subject: "Verify email",
  html: `
    <h2>Verify your email</h2>
    <p>Click verification link below</p>
    <a href="http://localhost:3000/users/verify/${verificationToken}">Verify email</a>
  `,
});

console.log("Email sent");
console.log("Preview URL:", nodemailer.getTestMessageUrl(info));

return res.status(201).json({
  status: "SUCCESS",
  message: "Successful signup. Please verify by clicking the link sent.",
});
  }
  catch (err) {
    console.error("signup err:", err);
    return res.status(500).json({
      status: "failed",
      message: "signup err",
    });
  }
});

router.get("/verify/:token", async (req, res) => {
  try {
    const { token } = req.params;

    //finding user with the link
    const users = await Users.findOne({ verificationToken: token });

     if (!users) {
      return res.status(400).json({
        status: "FAILED",
        message: "Invalid or expired verification link",
      });
    }

    //when user clicks the link
    users.verified = true;
    users.verificationToken = undefined;

    await users.save();
    console.log("User Id:", users._id);
    
    return res.status(200).json({
      status: "SUCCESS",
      message: "Email verified. You can now sign in.",
    });

   
  } catch (err) {
    console.error("verification err:", err);
    return res.status(500).json({
      status: "FAILED",
      message: "Server error verifying email",
    });
  }
});

// SIGNIN
router.post("/signin", async (req, res) => {
  try {
    let { email, password } = req.body;

    email = (email || "").trim().toLowerCase();
    password = (password || "").trim();

    if (!email || !password) {
      return res.status(400).json({
        status: "FAILED",
        message: "Email and password are required",
      });
    }

    const user = await Users.findOne({ email });
    if (!user) {
      return res.status(404).json({
        status: "FAILED",
        message: "User does not exist",
      });
    }

    if (!user.verified) {
      return res.status(403).json({
        status: "FAILED",
        message: "Verify your email first",
      });
    }

    const match = await bcrypt.compare(password, user.password);
    await contract.getUser(address);
    if (!match) {
      return res.status(401).json({
        status: "FAILED",
        message: "Incorrect password",
      });
    }

    return res.status(200).json({
      status: "SUCCESS",
      message: "Successfully logged in",
      data: user,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      status: "FAILED",
      message: "Signin error",
    });
  }
});

// LOGOUT
router.get("/logout", (req, res) => {
  if (req.session?.destroy) {
    return req.session.destroy(() => {
      res.status(200).json({ status: "SUCCESS", message: "Logged out" });
    });
  }

  return res.status(200).json({ status: "SUCCESS", message: "Logged out" });
});

export default router;
