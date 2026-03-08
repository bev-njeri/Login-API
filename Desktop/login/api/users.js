const jwt = require("jsonwebtoken");
const express = require('express');
const router = express.Router();
const bcrypt = require("bcrypt");
const crypto = require("crypto");
// mongodb user model
const users = require('./../models/users');
// user verification and email handler
const nodemailer = require("nodemailer");
const usersVerif = require('./../models/usersVerif');
const usersVerif_onchain = require("../bridge/bridge.js");

const getTransporter = require("../config/nodemailertest.js");

// SIGNUP
router.post('/signup', async (req, res) => {
    try {
        let { name, email, password, dateOfBirth } = req.body;

        name = name.trim();
        email = email.trim();
        password = password.trim();

        if (name === "" || email === "" || password === "" || dateOfBirth === "") {
            return res.json({
                status: "FAILED",
                message: "Empty input fields!"
            });
        }

        const existingUser = await users.findOne({ email });
        if (existingUser) {
            return res.json({
                status: "FAILED",
                message: "email exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const verificationToken = crypto.randomBytes(32).toString("hex");

        // DEFINE newUser in correct scope
        const newUser = new users({
            name,
            email,
            password: hashedPassword,
            dateOfBirth,
            verified: false,
            verificationToken
        });


        // save user
        await newUser.save();
        // send verification email
        const transporter = await getTransporter();

        const info = await transporter.sendMail({
            from: '"Auth App" maddison53@ethereal.email',
            to: email,
            subject: "Verify email",
            html: `
             <h2> Verify your email </h2>
             <p>Click verification link below</p>
             <a href="http://localhost:3000/users/verify/${verificationToken}">
                Verify email
             </a>
            `
        });

        console.log("Preview URL:", nodemailer.getTestMessageUrl(info));

        res.json({
            status: "Success",
            message: "Successful signup, Please verify by clicking the link sent."
        });

        } catch(err) {
            console.error(err);
            res.json({ status: "Failed", message: "signup err"});
        }
    });

//Verify email
    router.get("/verify/:token", async (req, res) => {
        try{
            const token = req.params.token;

            //find the user using the token sent
            const user = await users.findOne({ verificationToken: token });
            if (!user) {
                return res.send("Invalid link");
            }

            //if user is validated using the token, mark it as such
            user.verified = true;
            user.verificationToken = undefined;
            await user.save();

            //creating or updating the blockchain verification record
            const result = await usersVerif_onchain.updateOne(
                { wallet: user.wallet },
                {
                    $set:{
                        wallet: user.wallet,
                        verified: true,
                        syncedOnChain: false,
                        verifiedAt: new Date()
                    }
                },
                { upsert: true }
            );

            //JWT generated for the user
            const jwtToken = jwt.sign(
                {
                    sub: user._id.toString(),
                    wallet: user.wallet,
                    verified: true
                },
                process.env.JWT_SECRET,
                { expiresIn: "0.5h"}
            )

            res.send("Email verified");
        } catch (err) {
            console.error(err);
            res.status(200).send("Verification failed");
        }
    });
        


// SIGNIN 
//const getTransporter = require("../config/nodemailertest.js");
router.post('/signin', async (req, res) => {
    try {
        let { email, password } = req.body;

        email = email.trim();
        password = password.trim();

        const data = await users.find({ email });
        if (!data) {
            return res.json({
                status: "FAILED",
                message: "User does not exist"
            });
        }

        if (!data.verified) {
            return res.json({
                status: "FAILED",
                message: "Verify your email first"
            });
        }

        const match = await bcrypt.compare(password, data.password);

        if (!match) {
            return res.json({
                status: "failed",
                message:"incorrect password"
            });
        }

        res.json({
            status:"Success",
            message:"Succesfully logged in",
            data
        });

    }catch (err) {
        console.error(err);
        res.json({status: "Failed",
            message:"Signin err"
        });
    }

//logout
    router.get('/logout', Logout)
});

module.exports = router;
