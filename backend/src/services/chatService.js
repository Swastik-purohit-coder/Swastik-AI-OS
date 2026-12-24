const mongoose = require("mongoose");
const portfolioData = require("../data/portfolioData");
const ChatCache = require("../models/ChatCache");
const normalizeQuestion = require("../utils/normalizeQuestion");
const { detectIntent } = require("../utils/intentDetector");
const { resolveProject } = require("../utils/projectResolver");
const { buildChatContext } = require("../utils/buildChatContext");
const { getProjectKnowledge, searchProjectsByTech, syncAllProjects } = require("./projectKnowledgeService");
const { callGroqChat } = require("./groqService");

/**
 * Main AI Recruiter Assistant Chat Orchestration Service
 */
async function askPortfolioAI(question, conversationHistory = []) {
  if (!question || typeof question !== "string" || !question.trim()) {
    throw new Error("Message text is required.");
  }

  // 1. Detect Intent & Resolve Target Project
  const intent = detectIntent(question);
  const resolvedProject = resolveProject(question, conversationHistory);

  console.log(`🎯 Query Intent: [${intent}], Resolved Project: [${resolvedProject || "None"}]`);

  // 2. Fetch Relevant Knowledge Base Context
  let projectKnowledge = null;
  let searchResults = [];

  if (resolvedProject) {
    projectKnowledge = await getProjectKnowledge(resolvedProject);
  } else if (intent === "tech_search") {
    // Extract technology keyword from query (e.g. "MongoDB", "Socket.IO", "React", "Angular")
    const techMatches = question.match(/(mongodb|socket\.io|socket|react|angular|node|express|next|typescript|python|docker|aws)/i);
    const keyword = techMatches ? techMatches[0] : "";
    searchResults = await searchProjectsByTech(keyword);
  }

  // 3. Assemble Strictly Scoped Question-Aware Context
  const relevantContext = buildChatContext({
    question,
    intent,
    resolvedProject,
    projectKnowledge,
    searchResults,
    portfolioData,
  });

  // 4. Generate Unique Fine-Grained Cache Key
  const cacheKey = normalizeQuestion(question, intent, resolvedProject);

  // 5. Check MongoDB Chat Response Cache
  const isDbConnected = mongoose.connection && mongoose.connection.readyState === 1;

  if (isDbConnected) {
    try {
      const cachedResponse = await ChatCache.findOne({
        normalizedQuestion: cacheKey,
      });

      if (cachedResponse) {
        cachedResponse.usageCount += 1;
        await cachedResponse.save();
        console.log(`✅ Chat Cache Hit for key: [${cacheKey}]`);
        return cachedResponse.answer;
      }
    } catch (dbErr) {
      console.warn("⚠️ Chat Cache lookup failed, continuing:", dbErr.message);
    }
  }

  console.log(`❌ Chat Cache Miss for key: [${cacheKey}]`);

  // 6. Construct Dynamic System Prompt for Groq with Natural Human-Readable Formatting Instructions
  const systemPrompt = `You are Swastik AI Recruiter Assistant.

You are representing Swastik Kumar Purohit to recruiters, interviewers, and visitors.

FORMATTING & RESPONSE STYLE RULES (STRICT):
1. ANSWER THE QUESTION DIRECTLY: Start immediately with the direct answer to the user's specific question.
2. NO DEFAULT TABLES: DO NOT use Markdown tables (no | Header | Header |) unless the user explicitly requests a table (e.g. "make a table").
3. NATURAL & CONVERSATIONAL FORMAT: Use short paragraphs, bullet points (• or -) when listing items, bold keywords for key technologies and projects (e.g., **Node.js**, **Express.js**, **Swastik AI OS**).
4. NO AI META LANGUAGE: Never say "I retrieved information", "Based on my knowledge base", "GitHub API returned", or "According to my context". State the facts directly.
5. NO REPETITIVE INTRODUCTIONS: Do NOT start answers with "Swastik Kumar Purohit is a B.Tech student..." unless the user specifically asks "Who is Swastik?".
6. STICK TO VERIFIED FACTS: Use ONLY the verified context below. Use portfolio knowledge for profile/skills/education/internships/achievements, and repository details for projects. Do not invent metrics or revenue.

DETECTED INTENT:
${intent}

TARGET PROJECT:
${resolvedProject || "None"}

VERIFIED RELEVANT CONTEXT:
${relevantContext}`;

  // 7. Call Groq API
  const answer = await callGroqChat({
    systemPrompt,
    userMessage: question,
    conversationHistory,
  });

  // 8. Cache Valid Response in MongoDB
  if (isDbConnected && answer && !answer.includes("temporarily unable")) {
    try {
      await ChatCache.create({
        normalizedQuestion: cacheKey,
        originalQuestion: question,
        answer,
      });
      console.log(`💾 Saved response to ChatCache for key: [${cacheKey}]`);
    } catch (cacheSaveError) {
      console.warn("Notice: ChatCache save skipped or duplicate key:", cacheSaveError.message);
    }
  }

  return answer;
}

module.exports = {
  askPortfolioAI,
  syncAllProjects,
};
