const express = require("express");
const cors = require("cors");

const chatRoutes = require("./routes/chatRoutes");
const interviewRoutes = require("./routes/interviewRoutes");
const resumeAnalyzerRoutes = require("./routes/resumeAnalyzerRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

/**
 * CORS Configuration
 * Allow localhost during development
 * Allow your deployed frontend on Vercel
 */
const allowedOrigins = [
  "http://localhost:3000",
  process.env.FRONTEND_URL, // Add your Vercel URL in Render Environment Variables
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (Postman, mobile apps, curl)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("CORS Not Allowed"));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Health Check Route
 */
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    project: "Swastik AI OS Backend",
    status: "Running 🚀",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

/**
 * API Routes
 */
app.use("/api/chat", chatRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/resume-analyzer", resumeAnalyzerRoutes);
app.use("/api/contact", contactRoutes);

/**
 * 404 Handler
 */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found",
  });
});

/**
 * Global Error Handler
 */
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

module.exports = app;