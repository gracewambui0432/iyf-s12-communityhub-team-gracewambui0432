// Task 21.1: MongoDB Setup - Atlas connection with Mongoose
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI)
    gracewambui0432/task-23-23.5-production-build
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
 main
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
}
gracewambui0432/task-23-23.5-production-build
module.exports = connectDB;
module.exports = connectDB;
 main
