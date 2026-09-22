const { PROJECT_ALIASES } = require("../services/projectKnowledgeService");

/**
 * Resolve project name from question or recent conversation history
 */
function resolveProject(question, conversationHistory = []) {
  if (!question || typeof question !== "string") return null;

  const clean = question.toLowerCase().trim();

  // 1. Check for explicit project alias matches in question
  for (const [canonicalName, aliases] of Object.entries(PROJECT_ALIASES)) {
    for (const alias of aliases) {
      if (clean.includes(alias.toLowerCase())) {
        return canonicalName;
      }
    }
  }

  // 2. Check for pronouns or implicit references ("it", "this project", "that app", "its backend", "its database")
  const containsPronoun =
    clean.includes(" it ") ||
    clean.startsWith("it ") ||
    clean.endsWith(" it") ||
    clean.includes("this project") ||
    clean.includes("that project") ||
    clean.includes("this app") ||
    clean.includes("that app") ||
    clean.includes("its ");

  if (containsPronoun && Array.isArray(conversationHistory) && conversationHistory.length > 0) {
    // Search backwards through conversation history for the last mentioned project
    const reversedHistory = [...conversationHistory].reverse();
    for (const msg of reversedHistory) {
      const text = (msg.text || msg.content || "").toLowerCase();
      for (const [canonicalName, aliases] of Object.entries(PROJECT_ALIASES)) {
        for (const alias of aliases) {
          if (text.includes(alias.toLowerCase())) {
            console.log(`💡 Resolved pronoun reference ("it/this project") to: ${canonicalName}`);
            return canonicalName;
          }
        }
      }
    }
  }

  return null;
}

module.exports = {
  resolveProject,
};
