const { askPortfolioAI, syncAllProjects } = require("../services/chatService");

exports.chat = async (req, res) => {
  try {
    const { message, conversationHistory } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        reply: "Please provide a valid message.",
        message: "Message is required.",
      });
    }

    const history = Array.isArray(conversationHistory) ? conversationHistory : [];
    console.log(`💬 POST /api/chat received (messageLength=${message.trim().length}, historyCount=${history.length})`);

    const reply = await askPortfolioAI(message, history);

    res.json({
      success: true,
      reply: String(reply || "").trim(),
    });
  } catch (error) {
    const statusCode = error.httpStatus || 500;
    const errorCode = error.code || "CHAT_INTERNAL_ERROR";
    console.error(`Chat Controller Error [${errorCode}] (HTTP ${statusCode}):`, error.message);

    res.status(statusCode).json({
      success: false,
      errorCode,
      reply: "I'm temporarily unable to connect to the AI service. Please try again in a moment.",
      message: error.message,
    });
  }
};

exports.syncGitHub = async (req, res) => {
  try {
    console.log("🔄 Manual GitHub Project Knowledge Sync Triggered...");
    const synced = await syncAllProjects(true);
    res.json({
      success: true,
      message: `Successfully synchronized ${synced.length} projects from GitHub.`,
      projects: synced.map((p) => p.repositoryName),
    });
  } catch (error) {
    console.error("GitHub Sync Error:", error.message);
    res.status(500).json({
      success: false,
      message: "GitHub synchronization failed.",
      error: error.message,
    });
  }
};