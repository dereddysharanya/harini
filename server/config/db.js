import mongoose from 'mongoose';

/**
 * Connect to MongoDB using the configured MONGODB_URI.
 * Uses a single shared Mongoose connection across the Express server.
 */
export async function connectDatabase(mongoUri) {
  if (!mongoUri) {
    throw new Error('MONGODB_URI is not defined. Check your .env configuration.');
  }

  mongoose.set('strictQuery', true);

  const connection = await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
  });

  console.log(`MongoDB connected: ${connection.connection.host}/${connection.connection.name}`);
  return connection;
}
