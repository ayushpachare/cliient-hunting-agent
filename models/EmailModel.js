const mongoose = require('mongoose');

const emailSchema = new mongoose.Schema({
  to: String,
  subject: String,
  messageId: String,
  sentAt: Date,
  followUpSent: { type: Boolean, default: false },
});

module.exports = mongoose.model('Email', emailSchema);
