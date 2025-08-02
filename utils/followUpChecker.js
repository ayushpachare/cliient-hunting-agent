const EmailModel = require('./models/EmailModel');
const { google } = require('googleapis');
const sendFollowUp = require('./utils/sendFollowUp');

async function checkForFollowUps(auth) {
  const gmail = google.gmail({ version: 'v1', auth });

  const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);

  const emails = await EmailModel.find({
    sentAt: { $lte: twoDaysAgo },
    followUpSent: false,
  });

  for (const email of emails) {
    const thread = await gmail.users.messages.list({
      userId: 'me',
      q: `from:${email.to} newer_than:2d`, // check reply from receiver
    });

    if (!thread.data.messages || thread.data.messages.length === 0) {
      await sendFollowUp(auth, email.to, `RE: ${email.subject}`);
      email.followUpSent = true;
      await email.save();
    } else {
      console.log('Reply found, skipping follow-up for', email.to);
    }
  }
}

module.exports = checkForFollowUps;
