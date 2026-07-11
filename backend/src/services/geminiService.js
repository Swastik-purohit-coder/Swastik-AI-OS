const Groq = require("groq-sdk");

const portfolioData = require("../data/portfolioData");
const ChatCache = require("../models/ChatCache");
const normalizeQuestion = require("../utils/normalizeQuestion");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function askPortfolioAI(question) {
  // Normalize question
  const normalizedQuestion = normalizeQuestion(question);

  // Check MongoDB Cache
  const cachedAnswer = await ChatCache.findOne({
    normalizedQuestion,
  });

  if (cachedAnswer) {
    cachedAnswer.usageCount += 1;
    await cachedAnswer.save();

    console.log("✅ Cache Hit");

    return cachedAnswer.answer;
  }

  console.log("❌ Cache Miss");

  const prompt = `
You are Swastik AI Recruiter Assistant.

Candidate Name:
Swastik Kumar Purohit

Answer ONLY from the portfolio below.

If information is unavailable, reply:

"This information is not available in Swastik's portfolio."

Portfolio:

${portfolioData}

Recruiter Question:

${question}

Rules:

- Professional tone
- No markdown
- No hallucination
- Never invent information
`;

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 0.3,
    });

    const answer =
      completion.choices[0].message.content.trim();

    // Save into MongoDB
    await ChatCache.create({
      normalizedQuestion,
      originalQuestion: question,
      answer,
    });

    console.log("💾 Saved to Cache");

    return answer;
  } catch (error) {
    console.error("Groq Error:", error.message);

    return "AI service is temporarily unavailable.";
  }
}

module.exports = askPortfolioAI;