/**
 * Fine-Grained User Intent Detector (Hybrid Knowledge Router)
 */
function detectIntent(question) {
  if (!question || typeof question !== "string") return "general";

  const clean = question.toLowerCase().trim();

  // 1. Greetings
  if (/^(hi|hello|hey|greetings|good morning|good evening)$/i.test(clean)) {
    return "greetings";
  }

  // 2. Education & CGPA
  if (clean.includes("cgpa") || clean.includes("education") || clean.includes("college") || clean.includes("btech") || clean.includes("degree") || clean.includes("university")) {
    return "education";
  }

  // 3. Why Hire Swastik
  if (
    clean.includes("why should i hire") ||
    clean.includes("why hire") ||
    clean.includes("why consider swastik") ||
    clean.includes("what makes swastik different")
  ) {
    return "why_hire";
  }

  // 4. Bio / Profile / Overview
  if (
    clean.includes("who is swastik") ||
    clean.includes("tell me about swastik") ||
    clean.includes("swastik background") ||
    clean.includes("about swastik") ||
    clean.includes("recruiter summary") ||
    clean.includes("one minute introduction") ||
    clean.includes("overview of swastik")
  ) {
    return "profile";
  }

  // 5. Category Projects Queries (Must be checked BEFORE generic backend/frontend words)
  if (clean.includes("backend project") || clean.includes("backend projects") || clean.includes("show backend") || clean.includes("backend-oriented")) {
    return "backend_projects";
  }

  if (clean.includes("frontend project") || clean.includes("frontend projects") || clean.includes("show frontend")) {
    return "frontend_projects";
  }

  if (clean.includes("ai project") || clean.includes("ai projects") || clean.includes("ai features")) {
    return "ai_projects";
  }

  if (clean.includes("what projects") || clean.includes("show projects") || clean.includes("projects built") || clean === "projects" || clean.includes("portfolio projects")) {
    return "projects";
  }

  // 6. Skills Queries (Must be checked BEFORE project-specific words)
  if (clean.includes("strongest skill") || clean.includes("strongest skills") || clean.includes("strongest technical") || clean.includes("strongest areas")) {
    return "strongest_skills";
  }

  if (clean.includes("backend skill") || clean.includes("backend skills") || clean.includes("backend experience") || clean.includes("know node")) {
    return "backend_skills";
  }

  if (clean.includes("frontend skill") || clean.includes("frontend skills") || clean.includes("frontend experience") || clean.includes("know react")) {
    return "frontend_skills";
  }

  if (clean.includes("ai skill") || clean.includes("ai experience") || clean.includes("generative ai")) {
    return "ai_skills";
  }

  if (clean.includes("skill") || clean.includes("skills") || clean.includes("tech stack") || clean.includes("technologies does he know")) {
    return "skills";
  }

  // 7. Internships & Achievements
  if (clean.includes("internship") || clean.includes("internships") || clean.includes("work experience") || clean.includes("qskill") || clean.includes("syntecxhub")) {
    return "internships";
  }

  if (clean.includes("achievement") || clean.includes("achievements") || clean.includes("hackathon") || clean.includes("hackathons") || clean.includes("sih")) {
    return "achievements";
  }

  // 8. Cross-Project Technology Search
  if (
    (clean.includes("which project") || clean.includes("what project") || clean.includes("projects use") || clean.includes("project uses")) &&
    (clean.includes("mongodb") || clean.includes("socket") || clean.includes("react") || clean.includes("angular") || clean.includes("node") || clean.includes("express") || clean.includes("ai"))
  ) {
    return "tech_search";
  }

  // 9. Project Aspect Queries (When asking about a specific project)
  if (clean.includes("database") || clean.includes("db ") || clean.includes("mongodb") || clean.includes("postgres") || clean.includes("sqlite")) {
    return "project_database";
  }

  if (clean.includes("auth") || clean.includes("authentication") || clean.includes("jwt") || clean.includes("passport") || clean.includes("oauth") || clean.includes("login")) {
    return "project_authentication";
  }

  if (clean.includes("architecture") || clean.includes("structure") || clean.includes("design pattern") || clean.includes("how is it built") || clean.includes("how is it structured")) {
    return "project_architecture";
  }

  if (clean.includes("api") || clean.includes("endpoint") || clean.includes("routes") || clean.includes("controllers") || clean.includes("backend api")) {
    return "project_api";
  }

  if (clean.includes("backend") || clean.includes("server") || clean.includes("express")) {
    return "project_backend";
  }

  if (clean.includes("frontend") || clean.includes("ui") || clean.includes("client") || clean.includes("angular") || clean.includes("react") || clean.includes("nextjs")) {
    return "project_frontend";
  }

  if (clean.includes("realtime") || clean.includes("socket") || clean.includes("websocket")) {
    return "project_realtime";
  }

  if (clean.includes("technology") || clean.includes("technologies") || clean.includes("stack does")) {
    return "project_technologies";
  }

  return "project_details";
}

module.exports = {
  detectIntent,
};
