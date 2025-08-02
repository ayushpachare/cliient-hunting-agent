require('dotenv').config();
const fs = require('fs');
const csv = require('csv-parser');
const nodemailer = require('nodemailer');
const https = require('https');
const axios = require('axios');

// Gemini email generator
async function generateEmail(name, company) {
  const prompt = `
  Write a short, friendly cold email to ${name}, a founder at ${company}, offering web development services. 
  Keep it casual and useful. Under 80 words.
  `;

  try {
    const res = await axios.post(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=' + process.env.GEMINI_API_KEY,
      {
        contents: [{ parts: [{ text: prompt }] }]
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    const output = res.data.candidates[0].content.parts[0].text;
    return output;
  } catch (err) {
    console.error('❌ Gemini API error:', err.response?.data || err.message);
    return null;
  }
}

// Setup mail transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Telegram alert
function sendTelegramAlert(name, email, note) {
  const message = `📬 Email sent to ${email}\n👤 ${name}\n📝 ${note}`;
  const url = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage?chat_id=${process.env.TELEGRAM_CHAT_ID}&text=${encodeURIComponent(message)}`;
  https.get(url, (res) => {
    if (res.statusCode === 200) {
      console.log('✅ Telegram alert sent');
    } else {
      console.error('❌ Telegram error:', res.statusCode);
    }
  });
}

// Send email with AI-generated content
async function sendEmail(to, name, company) {
  const aiText = await generateEmail(name, company);
  if (!aiText) return;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: to,
    subject: `Website Help for ${company}`,
    text: aiText
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('❌ Email failed:', error);
    } else {
      console.log('✅ Email sent:', info.response);
      sendTelegramAlert(name, to, `Website help for ${company}`);
    }
  });
}

// Read CSV and process
fs.createReadStream('leads.csv')
  .pipe(csv())
  .on('data', (row) => {
    sendEmail(row.Email, row.Name, row.Company);
  })
  .on('end', () => {
    console.log('✅ All emails processed');
  });
