require("dotenv").config();
const mongoose = require("mongoose");

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/awesometodos";

const connectToMongoDB = async () => {
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log("Connected to MongoDB with Mongoose ✅");
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
    console.log("Full error:", error);
  }
};

const getConnectedClient = () => mongoose.connection;

module.exports = { connectToMongoDB, getConnectedClient };