import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/nexuscyber-hub';
    console.log(`Connecting to MongoDB at: ${connStr.replace(/:([^@:]+)@/, ':****@')}`);
    
    mongoose.set('strictQuery', true);
    await mongoose.connect(connStr);
    
    console.log('MongoDB Connected Successfully.');
  } catch (error) {
    console.error('MongoDB Connection Failed:', error);
    process.exit(1);
  }
};
