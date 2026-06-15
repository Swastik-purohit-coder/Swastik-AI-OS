const express = require("express");
const cors = require("cors");

const chatRoutes = require("./routes/chatRoutes");

const interviewRoutes = require("./routes/interviewRoutes");
const resumeAnalyzerRoutes = require(
  "./routes/resumeAnalyzerRoutes"
);
const contactRoutes = require("./routes/contactRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/chat", chatRoutes);



app.use("/api/interview", interviewRoutes);

app.use(
  "/api/resume-analyzer",
  resumeAnalyzerRoutes
);
app.use("/api/contact", contactRoutes);

module.exports = app;