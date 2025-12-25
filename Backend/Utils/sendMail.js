const path = require("path");
const router = path.join(__dirname, "../path.js");
const { configPath } = require(router);
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = require(configPath);
const nodemailer = require("nodemailer");

const sendMail = async (url, email, subject, msg) => {
  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: false,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });
    const mailOptions = {
      from: SMTP_USER,
      to: email,
      subject: subject,
      text: `${msg}: ${url}`,
    };
    await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully");
  } catch (err) {
    console.error("❌ Error sending email:", err);
    throw err;
  }
};

module.exports = { sendMail };
