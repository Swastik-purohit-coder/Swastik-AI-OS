require("dotenv").config();

const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  if (process.env.MONGO_URI) {
    console.log("Connecting to MongoDB...");
    try {
      await mongoose.connect(process.env.MONGO_URI);
      console.log("✅ MongoDB Connected successfully");
    } catch (error) {
      console.error("⚠️ MongoDB Connection Error:", error.message);
      console.log("Continuing server boot without MongoDB connection...");
    }
  } else {
    console.warn("⚠️ MONGO_URI is not defined in .env. Running server without MongoDB connection.");
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
};

startServer();