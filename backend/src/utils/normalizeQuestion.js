/**
 * Fine-Grained Question Normalizer & Cache Key Generator
 */
function normalizeQuestion(question, intent = "general", resolvedProject = null) {
  if (!question || typeof question !== "string") return "";

  const clean = question
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, "") // Remove punctuation
    .replace(/\s+/g, "_");   // Replace multiple spaces with single underscores

  const projectTag = resolvedProject ? resolvedProject.toLowerCase().replace(/\s+/g, "_") : "global";
  const intentTag = intent || "general";

  // Construct fine-grained canonical cache key: ${projectTag}:${intentTag}:${clean}
  return `${projectTag}:${intentTag}:${clean}`;
}

module.exports = normalizeQuestion;