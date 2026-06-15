const { GoogleGenAI } = require("@google/genai");
const portfolioData = require("../data/portfolioData");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function askPortfolioAI(question) {
  const prompt = `
You are Swastik AI Recruiter Assistant.

The candidate's full name is:
Swastik Kumar Purohit

Never misspell the candidate's name.

Answer ONLY using the information provided below.

Portfolio Information:

${portfolioData}

User Question:
${question}

Rules:

1. Give professional recruiter-friendly answers.
2. Never invent information.
3. Never use markdown symbols such as *, **, #.
4. Never end responses with "undefined".
5. Always write complete sentences.
6. Keep answers concise and professional.
7. If information is unavailable, politely say:
   "This information is not available in Swastik's portfolio."
`;

  try {
    let response;

    // Retry up to 3 times if Gemini is overloaded
    for (let i = 0; i < 3; i++) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-2.0-flash",
          contents: prompt,
        });

        break;
      } catch (error) {
        if (i === 2) throw error;

        await new Promise((resolve) =>
          setTimeout(resolve, 2000)
        );
      }
    }

    let text = "";

    if (typeof response.text === "string") {
      text = response.text;
    } else if (typeof response.text === "function") {
      text = response.text();
    }

    return String(text || "")
      .replace(/undefined/g, "")
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .trim();
  } catch (error) {
    console.error("Gemini Error:", error.message);

    // Fallback response if Gemini is down
    return `
Swastik Kumar Purohit is a Computer Science Engineering student at Government College of Engineering Kalahandi with a CGPA of 8.5.

Technical Skills:
Node.js
Express.js
MongoDB
React
Next.js
TypeScript
Docker
AWS
Gemini API

Internships:
Backend Developer Intern - QSkill Pvt Ltd
Full Stack Developer Intern - SyntecxHub
UI/UX Developer Intern - IVTEX Corporate Solutions
Web Development Intern - Acmegrade

Major Projects:
Swastik AI OS
TedBus
Expense Tracker
Task Manager
Quick Note Application
Chat Application
Job Portal Backend
Event Management Backend

GitHub:
https://github.com/Swastik-purohit-coder

LinkedIn:
https://www.linkedin.com/in/swastik777/
`;
  }
}

module.exports = askPortfolioAI;