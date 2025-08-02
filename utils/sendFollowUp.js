const { google } = require('googleapis');
const makeRawEmail = require('./makeRawEmail');

async function sendFollowUp(auth, to, subject) {
  const gmail = google.gmail({ version: 'v1', auth });

  const body = "Hey, just checking in. Any thoughts on my previous email?";
  const raw = makeRawEmail(to, subject, body);

  await gmail.users.messages.send({
    userId: 'me',
    requestBody: { raw },
  });

  console.log('Follow-up sent to:', to);
}

module.exports = sendFollowUp;
