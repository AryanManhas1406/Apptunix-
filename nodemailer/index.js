const express = require("express");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
require("dotenv").config();
app.use(express.json());

app.post("/sendemail", async (req, res) => {
  try {
    const { to, subject, message } = req.body;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.APP_PASSWORD
      }
    });

    const mailOptions = {
      from: process.env.EMAIL,  
      to: to,
      subject: subject,
      text: message
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "Email sent successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

app.listen(7070, () => {
  console.log("The Server is started properly");
});