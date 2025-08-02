const mongoose = require('mongoose');

const emailSchema = new mongoose.Schema({
  messageId: String, // Gmail message ID
  to: String,
  subject: String,
  body: String,
  sentAt: Date,
  followUpSent: { type: Boolean, default: false },
  replied: { type: Boolean, default: false }
});

module.exports = mongoose.model('Email', emailSchema);
