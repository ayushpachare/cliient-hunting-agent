require('dotenv').config();
const axios = require('axios');

async function generateEmail(name, company) {
  const prompt = `
  Write a short, friendly cold email to ${name}, a founder at ${company}, offering web development services. 
  Keep it casual and useful. Under 80 words.
  `;

  try {
    const res = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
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

// Test:
generateEmail("Ravi", "TechNova").then(console.log);
