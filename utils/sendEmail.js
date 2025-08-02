const { google } = require('googleapis');
const EmailModel = require('../models/EmailModel');
const makeRawEmail = require('./makeRawEmail');

async function sendEmail(auth, to, subject, body) {
  const gmail = google.gmail({ version: 'v1', auth });

  const raw = makeRawEmail(to, subject, body);

  const res = await gmail.users.messages.send({
    userId: 'me',
    requestBody: { raw },
  });

  const messageId = res.data.id;

  await EmailModel.create({
    to,
    subject,
    messageId,
    sentAt: new Date(),
    followUpSent: false,
  });

  console.log('Email sent & saved to DB:', to);
}

module.exports = sendEmail;
