const express = require("express")
const app = express()
const cors = require('cors');
require('dotenv').config(); 
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
app.use(bodyParser.json());

app.use(cors());

  app.use((req, res, next) => {
      res.setHeader("Access-Control-Allow-Origin", "*");
      next();
    });

    app.post('/send', async (req, res) => {
        const { email, subject } = req.body;
        console.log(email)
      
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.MY_EMAIL, // replace with your email
      pass: process.env.MY_PASSWORD // replace with your email password
    },
  });

  // Define the email options
  const mailOptions = {
    from: email, // replace with your email
    to:  email,
    subject: 'Subject: ' + subject,
    text: 'Body of the email',
  };

  try {
    // Send the email
    await transporter.sendMail(mailOptions);

    // Send a success response to the client
    res.json({ success: true });
  } catch (error) {
    console.error('Error sending email:', error);

    // Send an error response to the client
    res.status(500).json({ success: false, error: 'Failed to send email' });
  }
});



const port = 5000
app.listen(port , ()=> {
   console.log("Server is Running")
})