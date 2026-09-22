/**
 * Hybrid Question-Aware Context Builder
 * Assembles strictly scoped context for DeepBot from both Portfolio Data & GitHub Project Knowledge.
 * Formats instructions to produce natural, human-readable responses without Markdown tables.
 */

function buildChatContext({
  question,
  intent,
  resolvedProject,
  projectKnowledge,
  searchResults = [],
  portfolioData,
}) {
  // 1. Greetings
  if (intent === "greetings") {
    return `Query Type: Simple Greeting
Instructions: Greet the visitor politely as "Swastik AI Recruiter Assistant" and invite them to ask about Swastik's skills, education, projects, or experience.`;
  }

  // 2. Education & CGPA
  if (intent === "education") {
    return `Query Type: Candidate Education & Academic Performance
Candidate: Swastik Kumar Purohit
Degree: B.Tech in Computer Science and Engineering
Institution: Government College of Engineering Kalahandi, Odisha
CGPA: 8.5 / 10
Instructions: Answer directly in a single natural sentence. Example: "Swastik is pursuing a **B.Tech in Computer Science & Engineering** from **Government College of Engineering Kalahandi, Odisha**, with a CGPA of **8.5**." Do not use a table.`;
  }

  // 3. Why Hire Swastik
  if (intent === "why_hire") {
    return `Query Type: Recruiter Justification ("Why Hire Swastik?")
Candidate: Swastik Kumar Purohit (B.Tech CSE, CGPA 8.5)
Verified Background:
- Strong Computer Science fundamentals (8.5 CGPA) combined with hands-on full-stack development.
- Backend API engineering: Node.js, Express.js, MongoDB, REST APIs, JWT Authentication, MVC & Service-layer architecture.
- Frontend engineering: React, Next.js, TypeScript, Tailwind CSS.
- Real-world AI application development: DeepBot API, Groq, Gemini API, Prompt Engineering, LLM integrations (Swastik AI OS).
- Internship experience: QSkill Pvt Ltd (Backend), SyntecxHub (Full Stack), IVTEX (UI/UX), Acmegrade (Web Dev).
- Hackathon accomplishments: Smart India Hackathon Finalist (NIDHISETU), College Hackathon Winner (Nagarmitra), BPUT Hackathon Winner.
Instructions: Answer directly in 2-4 short, natural paragraphs using bold keywords for key skills. Do NOT use a table.`;
  }

  // 4. Strongest Skills & Skills Summary
  if (intent === "strongest_skills" || intent === "skills") {
    return `Query Type: Technical Skills & Strongest Skill Areas
Candidate: Swastik Kumar Purohit
Primary Focus: Backend Development, Full Stack Development, REST API Engineering, AI Application Development

Backend Stack: Node.js, Express.js, MongoDB, MongoDB Atlas, Mongoose, PostgreSQL, SQLite, REST APIs, JWT Authentication, Middleware, MVC Architecture, Service Layer Architecture.
Frontend Stack: React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, React Router, Context API, Framer Motion, Three.js, React Flow.
AI & LLM Integration: DeepBot API, Groq API, Gemini API, Prompt Engineering, AI Chatbots, Voice Assistant, Resume Analyzer, Interview Simulator (demonstrated in Swastik AI OS).
Cloud & Tools: AWS, Vercel, Render, Railway, Git, GitHub, Postman, VS Code.
Other Tech: Socket.IO (real-time chat), JWT, Bcrypt, Axios.

Instructions: Answer in 3-4 short, natural paragraphs explaining Swastik's strongest areas with bold keywords (e.g. **backend/full-stack development and AI-powered application development**). Mention project evidence naturally. Do NOT use a table.`;
  }

  // 5. Backend Skills Specific
  if (intent === "backend_skills") {
    return `Query Type: Backend Engineering Skills
Candidate: Swastik Kumar Purohit
Backend Technologies & Concepts: Node.js, Express.js, MongoDB, MongoDB Atlas, Mongoose, PostgreSQL, SQLite, REST APIs, JWT Authentication, Middleware, MVC Architecture, Service Layer Architecture.
Project Evidence: Job Portal Backend, Event Management Backend, TedBus, Quick Note Application, Chat Application.
Instructions: Answer directly in short paragraphs or grouped bullets about Swastik's backend capabilities. Do NOT use a table.`;
  }

  // 6. Frontend Skills Specific
  if (intent === "frontend_skills") {
    return `Query Type: Frontend Engineering Skills
Candidate: Swastik Kumar Purohit
Frontend Technologies: React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, React Router, Context API, Framer Motion, Three.js, React Three Fiber, React Flow.
Instructions: Answer directly about Swastik's frontend stack in natural sentences. Do NOT use a table.`;
  }

  // 7. AI Skills & AI Projects
  if (intent === "ai_skills" || intent === "ai_projects") {
    return `Query Type: AI Application Development & LLM Integration
Candidate: Swastik Kumar Purohit
AI Capabilities: DeepBot API integration, Groq SDK, Gemini API experience, Prompt Engineering, AI chatbot development, AI-powered automation.
Featured AI Project: Swastik AI OS (AI Recruiter Assistant, Voice Assistant, Resume Analyzer, Interview Simulator, Recruiter Dashboard).
Instructions: Summarize Swastik's AI/LLM experience naturally with bold keywords. Do NOT use a table.`;
  }

  // 8. Backend Projects Category Query
  if (intent === "backend_projects") {
    return `Query Type: Backend Projects Overview
Candidate: Swastik Kumar Purohit
Verified Backend-Focused Projects:
• **Job Portal Backend** — Node.js, Express and MongoDB; focused on job listings, applications and recruiting workflows.
• **Event Management Backend** — Node.js, Express and MongoDB; focused on event creation, registration and management.
• **TedBus** — Full-stack project with a Node.js/Express backend and MongoDB.
• **Chat Application** — Node.js with Socket.IO for real-time communication.
• **Swastik AI OS** — Node.js/Express backend supporting its AI-powered features.
• **Quick Note Application** & **Expense Tracker / Task Manager** — Node.js, Express and MongoDB CRUD APIs.

Instructions: Present a clean bulleted list formatted like: "• **Project Name** — Tech and description". Do NOT use a table.`;
  }

  // 9. Internships
  if (intent === "internships") {
    return `Query Type: Internship Experience
Candidate: Swastik Kumar Purohit
Verified Internships:
• **QSkill Pvt Ltd** — Backend Developer Intern
• **SyntecxHub** — Full Stack Developer Intern
• **IVTEX Corporate Solutions** — UI/UX Developer Intern
• **Acmegrade** — Web Development Intern

Instructions: Present a bulleted list of internships followed by a short concluding sentence. Do NOT use a table.`;
  }

  // 10. Achievements & Hackathons
  if (intent === "achievements") {
    return `Query Type: Achievements & Hackathon Wins
Candidate: Swastik Kumar Purohit
Accomplishments:
• **Smart India Hackathon Finalist** — NIDHISETU
• **College Hackathon Winner** — Nagarmitra
• **BPUT Hackathon Winner** — BPUT-HACKATHONN-

Instructions: Present a clean bulleted list followed by a brief sentence about rapid problem-solving. Do NOT use a table.`;
  }

  // 11. Cross-Project Tech Search
  if (intent === "tech_search") {
    let summary = `Query Type: Cross-Project Technology Search\nUser Question: ${question}\nMatching Verified Projects:\n`;
    if (searchResults && searchResults.length > 0) {
      searchResults.forEach((p) => {
        summary += `• **${p.repositoryName || p.name}** — ${p.description || ""} (Tech: ${(p.technologies || p.tech || []).join(", ")})\n`;
      });
    } else {
      summary += "No projects matched the search term directly in GitHub trees, but baseline project data contains verified implementations.\n";
    }
    summary += "\nInstructions: Format response as bullet points. Do NOT use a table.";
    return summary;
  }

  // 12. Project-Specific Details (Using GitHub Project Knowledge if resolved)
  if (resolvedProject && projectKnowledge) {
    const p = projectKnowledge;
    let contextHeader = `Query Type: Project Specific (${p.repositoryName})\nTarget Project: ${p.repositoryName}\nGitHub Repository: ${p.githubUrl}\nDescription: ${p.description || ""}\n`;

    if (intent === "project_database") {
      return `${contextHeader}
VERIFIED DATABASE INFORMATION FOR ${p.repositoryName}:
- Database Technologies: ${(p.database?.technologies || ["MongoDB"]).join(", ")}
- Database Models / Schemas: ${(p.database?.models || []).join(", ")}
Instructions: Answer directly in 1-2 natural sentences. Example: "**${p.repositoryName}** uses **MongoDB** for its database layer." Do NOT use a table.`;
    }

    if (intent === "project_authentication") {
      return `${contextHeader}
VERIFIED AUTHENTICATION INFORMATION FOR ${p.repositoryName}:
- Authentication Mechanisms: ${(p.authentication || (p.repositoryName === "TedBus" ? ["Passport.js", "JWT", "Google OAuth 2.0"] : p.repositoryName === "Quick Note Application" ? ["JWT Authentication"] : ["Session/JWT Auth"])).join(", ")}
Instructions: Answer directly in 2-3 natural sentences highlighting the authentication technologies (e.g. **Passport.js**, **JWT**, **Google OAuth**). Do NOT use a table.`;
    }

    if (intent === "project_architecture" || intent === "project_backend" || intent === "project_api") {
      return `${contextHeader}
VERIFIED BACKEND & ARCHITECTURE FOR ${p.repositoryName}:
- Backend Technologies: ${(p.backend?.technologies || ["Node.js", "Express.js"]).join(", ")}
- Routes & Endpoints: ${(p.backend?.routes || []).join(", ")}
- Controllers: ${(p.backend?.controllers || []).join(", ")}
- Architecture Patterns: ${(p.architecture || ["REST API Architecture", "MVC/Service Layer"]).join(", ")}
- README Overview: ${p.readmeSummary || ""}
Instructions: Answer the question directly in 2-3 short paragraphs using bold keywords. Do NOT use a table.`;
    }

    if (intent === "project_frontend") {
      return `${contextHeader}
VERIFIED FRONTEND INFORMATION FOR ${p.repositoryName}:
- Frontend Technologies: ${(p.frontend?.technologies || (p.repositoryName === "TedBus" ? ["Angular"] : ["React"])).join(", ")}
Instructions: Answer directly about the frontend implementation in natural sentences. Do NOT use a table.`;
    }

    if (intent === "project_technologies") {
      return `${contextHeader}
VERIFIED TECH STACK FOR ${p.repositoryName}:
- All Detected Technologies: ${(p.technologies || []).join(", ")}
- Primary Language: ${p.language || ""}
Instructions: Answer directly using short paragraphs or bullet points. Do NOT use a table.`;
    }

    // Default Project Details
    return `${contextHeader}
VERIFIED PROJECT DETAILS FOR ${p.repositoryName}:
- Primary Language: ${p.language || ""}
- Technologies: ${(p.technologies || []).join(", ")}
- Features: ${(p.features || []).join("; ")}
- Authentication: ${(p.authentication || []).join(", ")}
- Database: ${(p.database?.technologies || ["MongoDB"]).join(", ")}
- README Overview: ${p.readmeSummary || ""}
Instructions: Explain ${p.repositoryName} in 2-3 short, natural paragraphs using bold keywords. Do NOT use a table.`;
  }

  // 13. General Projects Portfolio Overview
  if (intent === "projects") {
    return `Query Type: Portfolio Projects Overview
Candidate: Swastik Kumar Purohit
Featured Projects:
• **Swastik AI OS** — AI-powered portfolio & recruiter platform (**Next.js, React, TypeScript, Node.js, Express, MongoDB Atlas, DeepBot API**)
• **TedBus** — Full-stack bus booking system (**Angular, Node.js, Express, MongoDB, Passport.js, JWT, Google OAuth**)
• **Quick Note Application** — Full-stack note taking app (**React, Node.js, Express, MongoDB, JWT**)
• **Expense Tracker** — Financial analytics app (**React, Node.js, Express, MongoDB**)
• **Task Manager** — Task CRUD platform (**React, Node.js, Express, MongoDB**)
• **Chat Application** — Real-time chat (**React, Node.js, Express, Socket.IO**)
• **Job Portal Backend** — REST APIs for job postings & applications (**Node.js, Express, MongoDB**)
• **Event Management Backend** — REST APIs for event registrations (**Node.js, Express, MongoDB**)
Instructions: Summarize Swastik's project portfolio in a clean bulleted list. Do NOT use a table.`;
  }

  // 14. Profile Overview
  if (intent === "profile") {
    return `Query Type: Candidate Profile Overview
Candidate: Swastik Kumar Purohit
Education: B.Tech in CSE at Government College of Engineering Kalahandi, Odisha (CGPA 8.5)
GitHub: https://github.com/Swastik-purohit-coder
LinkedIn: https://www.linkedin.com/in/swastik777/
Core Focus: Full Stack Development, Backend API Engineering, AI Application Development
Projects: Swastik AI OS, TedBus, Quick Note Application, Expense Tracker, Task Manager, Chat Application, Job Portal Backend, Event Management Backend.
Internships: QSkill Pvt Ltd (Backend), SyntecxHub (Full Stack), IVTEX (UI/UX), Acmegrade (Web Dev).
Achievements: Smart India Hackathon Finalist, Winner - College Hackathon, Winner - BPUT Hackathon.
Instructions: Provide a clear, natural professional profile overview in short paragraphs. Do NOT use a table.`;
  }

  // 15. General Fallback
  return `Query Type: General Query (${intent})
User Question: ${question}
Candidate Overview: Swastik Kumar Purohit (B.Tech CSE, 8.5 CGPA, Backend & AI Application Developer)
Skills Summary: Node.js, Express.js, MongoDB, React, Next.js, TypeScript, DeepBot API, REST APIs, JWT.
Instructions: Answer the specific question directly in natural, human-readable text. Do NOT use a table.`;
}

module.exports = {
  buildChatContext,
};
