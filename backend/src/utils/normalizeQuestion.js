function normalizeQuestion(question) {
  return question
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, "") // Remove punctuation
    .replace(/\s+/g, " ");   // Replace multiple spaces with one
}

module.exports = normalizeQuestion;