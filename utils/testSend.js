require('dotenv').config({ path: '../.env' }); // ✅ move up one level to load .env

const getAuth = require('./getAuth');          // ✅ same folder
const sendEmail = require('./sendEmail');      // ✅ same folder

(async () => {
  try {
    const auth = await getAuth();

    await sendEmail(
      auth,
      'yourrealemail@gmail.com',              // ✅ real test Gmail
      'Test Email from Ayush Agent',          
      'Hello, this is a test email with DB save.'
    );

    console.log('Test email sent ✅');
  } catch (err) {
    console.error('Error:', err.message);
  }
})();
