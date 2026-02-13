const mongoose = require('mongoose');

const connectDB = async () => {
  const MONGO_URI =
    process.env.MONGO_URI ||
    'mongodb+srv://HeemalSyangbo:Heemal123@cluster0.zzbqswi.mongodb.net/?appName=Cluster0';

  try {
    await mongoose.connect(MONGO_URI, {
      dbName: 'lab4_users_database',
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;

