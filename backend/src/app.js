const express = require("express");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");

const chatRoutes = require("./routes/chatRoutes");
const interviewRoutes = require("./routes/interviewRoutes");
const resumeAnalyzerRoutes = require("./routes/resumeAnalyzerRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

// Trust Render / reverse-proxy headers so rate limiting uses the real client IP
app.set("trust proxy", 1);

/**
 * CORS Configuration
 * Allow localhost during development and the deployed Vercel frontend
 */
const envFrontendOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const allowedOrigins = Array.from(
  new Set([
    "https://swastik-ai-os.vercel.app",
    "http://localhost:3000",
    "http://localhost:3001",
    "http://localhost:5173",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
    ...envFrontendOrigins,
  ])
);

const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (curl, health checks, server-to-server)
    if (!origin) return callback(null, true);

    const normalizedOrigin = origin.replace(/\/+$/, "");
    if (allowedOrigins.includes(normalizedOrigin)) {
      return callback(null, true);
    }

    console.warn(`⚠️ CORS blocked request from origin: ${origin}`);
    return callback(null, false);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  optionsSuccessStatus: 204,
};

// Apply CORS before rate limiting and all routes
app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

/**
 * Lightweight request logger (no secrets or payloads)
 */
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    if (req.path === "/health") return;
    const duration = Date.now() - start;
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`
    );
  });
  next();
});

/**
 * Health Check Routes (before rate limiting)
 */
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "ok",
    service: "Swastik AI OS Backend",
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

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
 * Rate Limiting for API routes (after CORS, never limits OPTIONS preflight)
 */
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 120, // reasonable limit per IP per 15 minutes
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === "OPTIONS",
  message: {
    success: false,
    reply: "Too many requests. Please wait a moment and try again.",
    message: "Too many requests, please try again later.",
  },
});

app.use("/api", apiLimiter);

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
  console.error("❌ Unhandled Express Error:", err.message);
  if (err.stack) {
    console.error(err.stack);
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

module.exports = app;