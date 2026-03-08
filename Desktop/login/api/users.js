import jwt from "jsonwebtoken";
import express from "express";
import bcrypt from "bcrypt";
import crypto from "crypto";
import nodemailer from "nodemailer";

import users from "./../models/users";
import usersVerif_onchain from "../bridge/bridge.js";
import getTransporter from "../config/nodemailertest.js";

const router = express.Router();

// SIGNUP
router.post("/signup", async (req, res) => {
  try {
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

    const existingUser = await users.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        status: "FAILED",
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString("hex");

    const newUser = new users({
      name,
      email,
      password: hashedPassword,
      dateOfBirth,
      verified: false,
      verificationToken,
    });

    await newUser.save();

    const transporter = await getTransporter();
    const info = await transporter.sendMail({
      from: '"Auth App" maddison53@ethereal.email',
      to: email,
      subject: "Verify email",
      html: `
        <h2>Verify your email</h2>
        <p>Click verification link below</p>
        <a href="http://localhost:3000/users/verify/${verificationToken}">Verify email</a>
      `,
    });

    console.log("Preview URL:", nodemailer.getTestMessageUrl(info));

    return res.status(201).json({
      status: "SUCCESS",
      message: "Successful signup. Please verify by clicking the link sent.",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: "FAILED", message: "Signup error" });
  }
});

// VERIFY EMAIL
router.get("/verify/:token", async (req, res) => {
  try {
    const { token } = req.params;

    const user = await users.findOne({ verificationToken: token });
    if (!user) {
      return res.status(400).send("Invalid or expired link");
    }

    user.verified = true;
    user.verificationToken = undefined;
    await user.save();

    await usersVerif_onchain.updateOne(
      { wallet: user.wallet },
      {
        $set: {
          wallet: user.wallet,
          verified: true,
          syncedOnChain: false,
          verifiedAt: new Date(),
        },
      },
      { upsert: true }
    );

    const jwtToken = jwt.sign(
      {
        sub: user._id.toString(),
        wallet: user.wallet,
        verified: true,
      },
      process.env.JWT_SECRET,
      { expiresIn: "30m" }
    );

    return res.status(200).json({ message: "Email verified", token: jwtToken });
  } catch (err) {
    console.error(err);
    return res.status(500).send("Verification failed");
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

    const user = await users.findOne({ email });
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
