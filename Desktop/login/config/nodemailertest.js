const nodemailer = require("nodemailer");
//let transporter;
// Create a transporter using Ethereal test credentials.
const getTransporter = async () => {
    const testAccount = await nodemailer.createTestAccount();

    console.log("Ethereal credentials:", testAccount.user);

    
    const transporter = nodemailer.createTransport({
        host:"smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
            user:testAccount.user,
            pass:testAccount.pass
        }
    });
    return transporter;
};

//createTransporter();
module.exports = getTransporter;
