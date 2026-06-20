const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (mongoUri) {
      try {
        const conn = await mongoose.connect(mongoUri);
        console.log(`MongoDB connected: ${conn.connection.host}`);
        return;
      } catch (err) {
        console.error(`Error connecting to MongoDB at ${mongoUri}: ${err.message}`);
      }
    }

    // Fallback: use in-memory MongoDB for fast local development
    console.log('Falling back to in-memory MongoDB for development...');
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    const inMemoryUri = mongod.getUri();
    const conn = await mongoose.connect(inMemoryUri);
    console.log(`In-memory MongoDB started: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
