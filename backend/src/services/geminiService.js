const { askPortfolioAI } = require("./chatService");

/**
 * Legacy wrapper for askPortfolioAI to maintain backwards compatibility
 * completely removing direct Groq dependency for chatbot operations.
 */
module.exports = askPortfolioAI;