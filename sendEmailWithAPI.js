require("dotenv").config();
const nodemailer = require("nodemailer");

async function sendEmailWithAppPassword(to, subject, text) {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: `Ayush Pachare <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
    });

    console.log("✅ Email sent:", info.response);
  } catch (err) {
    console.error("❌ Email send failed:", err.message);
  }
}

// Test call
sendEmailWithAppPassword("test@example.com", "App Password Test 🚀", "This email is sent using Gmail App Password.");

