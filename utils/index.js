const mongoose = require('mongoose');
const cron = require('node-cron');
const getAuth = require('./utils/getAuth');
const checkForFollowUps = require('./followUpChecker');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB connected');
}).catch((err) => {
  console.error('MongoDB Error:', err);
});

// Schedule follow-up check every 6 hours
cron.schedule('0 */6 * * *', async () => {
  const auth = await getAuth();
  await checkForFollowUps(auth);
});
