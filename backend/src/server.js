require("dotenv").config();

const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const HOST = "0.0.0.0";

process.on("unhandledRejection", (reason) => {
  console.error("❌ Unhandled Promise Rejection:", reason);
});

process.on("uncaughtException", (error) => {
  console.error("❌ Uncaught Exception:", error);
});

const startServer = async () => {
  console.log("🔧 Starting Swastik AI OS Backend...");
  console.log(`📌 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`📌 GROQ_API_KEY configured: ${Boolean((process.env.GROQ_API_KEY || "").trim())}`);
  console.log(`📌 GROQ_MODEL: ${(process.env.GROQ_MODEL || "openai/gpt-oss-120b").trim()}`);
  console.log(`📌 FRONTEND_URL configured: ${Boolean(process.env.FRONTEND_URL)}`);

  if (process.env.MONGO_URI) {
    console.log("Connecting to MongoDB...");
    try {
      await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 5000,
      });
      console.log("✅ MongoDB Connected successfully");
    } catch (error) {
      console.error("⚠️ MongoDB Connection Error:", error.message);
      console.log("Continuing server boot without MongoDB connection...");
    }
  } else {
    console.warn("⚠️ MONGO_URI is not defined in .env. Running server without MongoDB connection.");
  }

  app.listen(PORT, HOST, () => {
    console.log(`🚀 Server listening on http://${HOST}:${PORT}`);
  });
};

startServer();