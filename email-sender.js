const nodemailer = require("nodemailer");
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "diallokhayar@gmail.com",
    pass: "dyll utcq bimc mpsv"
  },
  tls: {
    rejectUnauthorized: false
  }
});

const mailOptions = {
  from: "diallokhayar@gmail.com",
  to: "diallokhayarE@gmail.com",
  subject: "Test Node.js",
  text: "Hello, ceci est un email envoyé avec Node.js !"
};

transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Email envoyé :", info.response);
  }
});