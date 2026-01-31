const express = require('express');
const router = express.Router();

//mongodb user model
const users = require('./../models/users');

//password handler
const bcrypt = require('./../models/users');

//signup
router.post('/signup', (req, res) => {
    let{name, email, password, dateOfBirth} = req.body;
    name = name.trim();
    email = email.trim();
    password = password.trim();

    if (name == "" || email == "" || password == "" || dateOfBirth == "") {
        res.json({
            status: "FAILED",
            message: "Empty input fields!"
        });
    }   else if (!/^[a-zA-Z ]*$/.test(name)){
            res.json({
                status: "FAILED",
                message: "Invalid name entered"
        }) 
    }    else if (typeof email !== "string" || !email.includes("@")) {
    return res.json({
        status: "FAILED",
        message: "Invalid email entered"
    })
    }   else if (!new Date(dateOfBirth).getTime()){
            res.json({
                status: "FAILED",
                message: "Invalid date of birth"
            })
    }   else if (password.length < 8){
            res.json({
                status: "FAILED",
                message: "Password is too short!"
            })
    } else {
        //check if user exists
        console.log("email:", email);
        console.log("body:", req.body);
            users.find({email}).then(result => {
                if (result.length) {
                    //user exists
                    res.json({
                        status: "FAILED",
                        message: "email already exists"
                    })
                } else {
                    // Try to create new user
                    //password handling
                    const saltRounds = 10;
                    bcrypt.hash(password, saltRounds).then(hashedPassword => {
                        const newUser = new users({
                            name,
                            email,
                            password: hashedPassword,
                            dateOfBirth
                    });
                    })
                        newUser.save().then(result => {
                            res.json({
                                status: "SUCCESS",
                                message: "Signup successful",
                                data: result,
                            })
                        })
                    
                        .catch(err => {
                            res.json({
                            status: "FAILED",
                            message: "An error occurred while saving user"
                        })
                    })
                    .catch(err => {
                        res.json({
                            status: "FAILED",
                            message: "An error occurred while hashing password!"
                        })
                    })
                }
            }).catch(err => {
                console.log(err);
                res.json({
                    status: "FAILED",
                    message: "An error occured while checking for an existing user"
    
                });
            })}
    });

//signin
router.post('/signin', (req, res) => {
    let{email, password} = req.body;

    email = email.trim();
    password = password.trim();

    if (email == "" || password == "") {
        return res.json({
            status: "FAILED",
            message: "Please fill in fields with your credentials"
        });
    }
        users.find({email})
        .then(_users => {
            //if the user exists
            const hashedPassword = data[0].password;
            bcrypt.compare(password, hashedPassword).then(result => {
                if (result) {
                    //do the passwords match?
                    res.json({
                        status: "SUCCESS",
                        message: "Sign in successful",
                        data: data
                    });
                } else {
                    res.json({
                        status:"Failed",
                        message:"Please try putting in the correct password"
                    });
                }
            })
            .catch(err => {
                console.error(err);
                res.json({
                    status: "Failed",
                    message: "An error occured when comparing passwords"
                });
            });
        }) 
            .catch(err => {
                console.error(err);
                res.json({
                    status: "FAILED",
                    message: "An error occurred when checking for existing users"
                });
            });
});

module.exports = router;