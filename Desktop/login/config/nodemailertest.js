import nodemailer from "nodemailer";
//let transporter;
// Create a transporter using Ethereal test credentials.
export default async function getTransporter() {
  const testAccount = await nodemailer.createTestAccount();

  console.log("Ethereal credentials:", testAccount.user);

  return nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass
    }
  });
}

//createTransporter();
//module.exports = getTransporter;
