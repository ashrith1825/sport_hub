const mongoose = require('mongoose');
require('dotenv').config();

const dbURI = process.env.MONGO_URI;
if (!dbURI) {
  console.error('❌ No MongoDB connection string provided in .env (MONGO_URI)');
  process.exit(1);
}

mongoose.connect(dbURI);

mongoose.connection.on('connected', () => {
  console.log(`✅ Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', (err) => {
  console.error('❌ Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.warn('⚠️  Mongoose disconnected');
});

const gracefulShutdown = async (msg) => {
  try {
    await mongoose.connection.close();
    console.log(`🔌 Mongoose disconnected through ${msg}`);
  } catch (err) {
    console.error('Error during mongoose disconnect:', err);
  }
};

process.once('SIGUSR2', async () => {
  await gracefulShutdown('nodemon restart');
  process.kill(process.pid, 'SIGUSR2');
});

process.on('SIGINT', async () => {
  await gracefulShutdown('app termination');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await gracefulShutdown('Heroku app shutdown');
  process.exit(0);
});
