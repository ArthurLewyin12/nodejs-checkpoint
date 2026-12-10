// Exercise 5: send an email to myself with nodemailer
require("dotenv").config({ quiet: true });
const nodemailer = require("nodemailer");

const { EMAIL_USER, EMAIL_PASS } = process.env;

if (!EMAIL_USER || !EMAIL_PASS) {
  console.error("EMAIL_USER and EMAIL_PASS are missing. Copy .env.example to .env and fill it.");
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS, // Gmail app password
  },
});

const mailOptions = {
  from: EMAIL_USER,
  to: EMAIL_USER, // I send the email to myself
  subject: "Sending Email using Node.js",
  text: "That was easy!",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error("Error:", error.message);
  } else {
    console.log("Email sent: " + info.response);
  }
});
