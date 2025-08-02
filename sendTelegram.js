require('dotenv').config();
const https = require('https');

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

// Example test
sendTelegramAlert('Ravi', 'ravi@technova.com', 'Wants a landing page');
