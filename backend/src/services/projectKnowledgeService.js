const mongoose = require("mongoose");
const ProjectKnowledge = require("../models/ProjectKnowledge");
const githubService = require("./githubService");
const projectsData = require("../data/projectsData");

// Default cache TTL: 24 hours (86,400,000 ms)
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

// Curated Project Metadata & Aliases for Swastik's Portfolio Projects
const PROJECT_ALIASES = {
  "Swastik AI OS": ["swastik ai os", "ai os", "ai portfolio", "portfolio app", "recruiter platform", "swastik-ai-os"],
  "TedBus": ["tedbus", "ted bus", "bus booking", "bus app", "redbus", "redbus clone"],
  "Quick Note Application": ["quick note", "quick note application", "note app", "notes project", "quick-note-application"],
  "Expense Tracker": ["expense tracker", "expense app", "budget app", "syntecxhub_expense_tracker"],
  "Task Manager": ["task manager", "task app", "syntecxhub_task_manager"],
  "Chat Application": ["chat application", "chat app", "messaging project", "real-time chat", "syntecxhub_chat_application"],
  "Job Portal Backend": ["job portal backend", "job backend", "job portal", "job-portal-management-system-backend"],
  "Event Management Backend": ["event management backend", "event backend", "event management", "event-management-system-backend"],
};

/**
 * Extract technology names from package.json dependencies
 */
function extractTechFromPackageJson(pkg) {
  if (!pkg) return [];
  const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
  const techMap = {
    express: "Express.js",
    mongoose: "MongoDB / Mongoose",
    mongodb: "MongoDB",
    react: "React",
    next: "Next.js",
    angular: "Angular",
    "socket.io": "Socket.IO",
    "socket.io-client": "Socket.IO Client",
    passport: "Passport.js",
    jsonwebtoken: "JWT (JSON Web Tokens)",
    bcrypt: "Bcrypt Authentication",
    "pdf-parse": "PDF Parsing",
    "groq-sdk": "Groq API",
    "@google/genai": "Google Gemini AI",
    typescript: "TypeScript",
    tailwindcss: "Tailwind CSS",
    "framer-motion": "Framer Motion",
    three: "Three.js",
    "@react-three/fiber": "React Three Fiber",
    axios: "Axios HTTP Client",
    nodemailer: "Nodemailer (Email Service)",
    cors: "CORS Middleware",
  };

  const detected = new Set();
  Object.keys(deps).forEach((dep) => {
    Object.keys(techMap).forEach((key) => {
      if (dep === key || dep.includes(key)) {
        detected.add(techMap[key]);
      }
    });
  });

  return Array.from(detected);
}

/**
 * Analyze repo structure to classify features and architectural components
 */
function analyzeRepoTree(tree) {
  const info = {
    routes: [],
    controllers: [],
    models: [],
    services: [],
    middleware: [],
    hasAuth: false,
    hasSocket: false,
    hasDatabase: false,
  };

  if (!Array.isArray(tree)) return info;

  tree.forEach((filePath) => {
    const lower = filePath.toLowerCase();
    if (lower.includes("route")) info.routes.push(filePath);
    if (lower.includes("controller")) info.controllers.push(filePath);
    if (lower.includes("model") || lower.includes("schema")) info.models.push(filePath);
    if (lower.includes("service")) info.services.push(filePath);
    if (lower.includes("middleware") || lower.includes("auth")) {
      info.middleware.push(filePath);
      info.hasAuth = true;
    }
    if (lower.includes("socket") || lower.includes("chat")) info.hasSocket = true;
    if (lower.includes("db") || lower.includes("mongo") || lower.includes("postgres")) info.hasDatabase = true;
  });

  return info;
}

/**
 * Synchronize repository data from GitHub into MongoDB ProjectKnowledge
 */
async function syncProjectFromGitHub(repoObj) {
  const repoName = repoObj.name;
  console.log(`🔄 Syncing GitHub repository: ${repoName}`);

  const defaultBranch = repoObj.default_branch || "main";
  const readme = await githubService.fetchReadme(repoName, defaultBranch);
  const pkg = await githubService.fetchPackageJson(repoName, defaultBranch);
  const tree = await githubService.fetchRepoTree(repoName, defaultBranch);
  const repoAnalysis = analyzeRepoTree(tree);
  const pkgTech = extractTechFromPackageJson(pkg);

  const matchedBaseline = projectsData.find(
    (p) =>
      p.name.toLowerCase() === repoName.toLowerCase() ||
      p.name.replace(/\s+/g, "-").toLowerCase() === repoName.toLowerCase() ||
      (p.github && p.github.includes(repoName))
  );

  const canonicalName = matchedBaseline ? matchedBaseline.name : repoName;
  const aliases = PROJECT_ALIASES[canonicalName] || [repoName.toLowerCase()];

  const doc = {
    repositoryName: canonicalName,
    githubUrl: repoObj.html_url || `https://github.com/Swastik-purohit-coder/${repoName}`,
    description: repoObj.description || (matchedBaseline ? matchedBaseline.description : ""),
    language: repoObj.language || "",
    topics: repoObj.topics || [],
    aliases,
    keywords: [canonicalName, ...aliases, repoObj.language || ""].filter(Boolean),
    technologies: Array.from(new Set([...pkgTech, repoObj.language || ""].filter(Boolean))),
    features: matchedBaseline ? [matchedBaseline.description] : [],
    frontend: {
      technologies: pkgTech.filter((t) => ["React", "Next.js", "Angular", "TypeScript", "Tailwind CSS"].includes(t)),
      structure: tree.filter((f) => f.startsWith("src/") || f.startsWith("components/") || f.startsWith("pages/")),
    },
    backend: {
      technologies: pkgTech.filter((t) => ["Node.js", "Express.js", "JWT (JSON Web Tokens)", "Passport.js"].includes(t)),
      structure: tree.filter((f) => f.startsWith("backend/") || f.startsWith("routes/") || f.startsWith("controllers/")),
      routes: repoAnalysis.routes,
      controllers: repoAnalysis.controllers,
      services: repoAnalysis.services,
    },
    database: {
      technologies: pkgTech.filter((t) => ["MongoDB", "MongoDB / Mongoose", "PostgreSQL", "SQLite"].includes(t)),
      models: repoAnalysis.models,
    },
    authentication: repoAnalysis.hasAuth || pkgTech.some((t) => t.includes("JWT") || t.includes("Passport"))
      ? ["JWT Authentication", repoName.toLowerCase().includes("tedbus") ? "Google OAuth 2.0" : null].filter(Boolean)
      : [],
    apis: repoAnalysis.routes.length > 0 ? repoAnalysis.routes : ["REST API Endpoints"],
    realtime: repoAnalysis.hasSocket || pkgTech.some((t) => t.includes("Socket.IO")) ? ["Socket.IO Real-time Communication"] : [],
    ai: pkgTech.some((t) => t.includes("Groq") || t.includes("Gemini") || repoName.toLowerCase().includes("ai")) ? ["DeepBot API Integration", "Generative AI"] : [],
    deployment: ["Vercel", repoName.toLowerCase().includes("backend") ? "Render" : "Render"],
    architecture: repoAnalysis.routes.length > 0 ? ["MVC Architecture", "REST API Layer", "Service Layer"] : ["Modular Frontend Component Architecture"],
    readmeSummary: readme ? readme.slice(0, 1500) : "",
    sourceSummary: `Files count: ${tree.length}. Routes: ${repoAnalysis.routes.length}. Models: ${repoAnalysis.models.length}.`,
    relevantFiles: tree.slice(0, 30),
    lastSyncedAt: new Date(),
  };

  const isDbConnected = mongoose.connection && mongoose.connection.readyState === 1;
  if (isDbConnected) {
    try {
      await ProjectKnowledge.findOneAndUpdate(
        { repositoryName: canonicalName },
        doc,
        { upsert: true, new: true }
      );
      console.log(`💾 Saved ProjectKnowledge to MongoDB for: ${canonicalName}`);
    } catch (dbErr) {
      console.warn(`MongoDB write error for ${canonicalName}:`, dbErr.message);
    }
  }

  return doc;
}

/**
 * Sync all repositories from GitHub if cache is stale or missing
 */
async function syncAllProjects(force = false) {
  const isDbConnected = mongoose.connection && mongoose.connection.readyState === 1;

  if (isDbConnected && !force) {
    try {
      const existing = await ProjectKnowledge.find();
      if (existing.length > 0) {
        const oldestSync = Math.min(...existing.map((e) => new Date(e.lastSyncedAt).getTime()));
        if (Date.now() - oldestSync < CACHE_TTL_MS) {
          console.log(`✅ Using cached ProjectKnowledge in MongoDB (${existing.length} projects).`);
          return existing;
        }
      }
    } catch (err) {
      console.warn("MongoDB ProjectKnowledge read error:", err.message);
    }
  }

  console.log("🌐 Fetching fresh repository list from GitHub API...");
  const repos = await githubService.fetchUserRepositories();

  if (!Array.isArray(repos) || repos.length === 0) {
    console.warn("⚠️ GitHub fetch returned 0 repos. Using baseline portfolio project data.");
    return [];
  }

  const syncPromises = repos.map((repo) => syncProjectFromGitHub(repo));
  const results = await Promise.all(syncPromises);
  return results.filter(Boolean);
}

/**
 * Retrieve project knowledge for a specific project by canonical name or alias
 */
async function getProjectKnowledge(projectName) {
  if (!projectName) return null;

  const isDbConnected = mongoose.connection && mongoose.connection.readyState === 1;
  const searchClean = projectName.toLowerCase().trim();

  if (isDbConnected) {
    try {
      const found = await ProjectKnowledge.findOne({
        $or: [
          { repositoryName: new RegExp(`^${searchClean}$`, "i") },
          { aliases: searchClean },
          { keywords: searchClean },
        ],
      });
      if (found) return found.toObject();
    } catch (dbErr) {
      console.warn("MongoDB getProjectKnowledge query failed:", dbErr.message);
    }
  }

  // Fallback to baseline projectsData if MongoDB search did not match
  const baseline = projectsData.find(
    (p) =>
      p.name.toLowerCase() === searchClean ||
      (PROJECT_ALIASES[p.name] && PROJECT_ALIASES[p.name].includes(searchClean))
  );

  if (baseline) {
    return {
      repositoryName: baseline.name,
      githubUrl: baseline.github || "https://github.com/Swastik-purohit-coder",
      description: baseline.description,
      technologies: baseline.tech || [],
      features: [baseline.description],
      authentication: baseline.name === "TedBus" ? ["Passport.js", "JWT", "Google OAuth"] : baseline.name === "Quick Note Application" ? ["JWT Authentication"] : [],
      database: { technologies: ["MongoDB"] },
    };
  }

  return null;
}

/**
 * Search all projects by technology name (e.g. Socket.IO, MongoDB, Angular, React)
 */
async function searchProjectsByTech(techQuery) {
  if (!techQuery) return [];
  const cleanTech = techQuery.toLowerCase();
  const isDbConnected = mongoose.connection && mongoose.connection.readyState === 1;

  if (isDbConnected) {
    try {
      const matches = await ProjectKnowledge.find({
        $or: [
          { technologies: new RegExp(cleanTech, "i") },
          { "frontend.technologies": new RegExp(cleanTech, "i") },
          { "backend.technologies": new RegExp(cleanTech, "i") },
          { "database.technologies": new RegExp(cleanTech, "i") },
          { realtime: new RegExp(cleanTech, "i") },
        ],
      });
      if (matches.length > 0) return matches.map((m) => m.toObject());
    } catch {
      // fallback
    }
  }

  // Fallback match using baseline data
  return projectsData
    .filter((p) => {
      const techStr = (p.tech || []).join(" ").toLowerCase() + " " + p.description.toLowerCase();
      return techStr.includes(cleanTech);
    })
    .map((p) => ({
      repositoryName: p.name,
      description: p.description,
      technologies: p.tech || [],
      githubUrl: p.github || "",
    }));
}

module.exports = {
  syncAllProjects,
  getProjectKnowledge,
  searchProjectsByTech,
  PROJECT_ALIASES,
};
