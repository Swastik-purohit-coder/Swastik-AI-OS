/**
 * GitHub API Service
 * Fetches public repository metadata, file trees, package.json, and READMEs for Swastik-purohit-coder
 */

const GITHUB_USERNAME = "Swastik-purohit-coder";

function getHeaders() {
  const headers = {
    "User-Agent": "Swastik-AI-OS-Backend",
    Accept: "application/vnd.github.v3+json",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

/**
 * Fetch list of all public repositories for Swastik-purohit-coder
 */
async function fetchUserRepositories() {
  const url = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;
  try {
    const response = await fetch(url, { headers: getHeaders() });
    if (!response.ok) {
      console.warn(`GitHub repos fetch failed with status ${response.status}`);
      return [];
    }
    const repos = await response.json();
    return Array.isArray(repos) ? repos : [];
  } catch (error) {
    console.error("GitHub fetchUserRepositories error:", error.message);
    return [];
  }
}

/**
 * Fetch repository README file content
 */
async function fetchReadme(repoName, defaultBranch = "main") {
  const branches = [defaultBranch, "main", "master"];
  for (const branch of branches) {
    const url = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${repoName}/${branch}/README.md`;
    try {
      const response = await fetch(url, { headers: getHeaders() });
      if (response.ok) {
        const text = await response.text();
        if (text && text.trim() && !text.includes("404: Not Found")) {
          return text.trim();
        }
      }
    } catch {
      // try next branch
    }
  }
  return "";
}

/**
 * Fetch package.json content for a repository
 */
async function fetchPackageJson(repoName, defaultBranch = "main") {
  const branches = [defaultBranch, "main", "master"];
  for (const branch of branches) {
    const url = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${repoName}/${branch}/package.json`;
    try {
      const response = await fetch(url, { headers: getHeaders() });
      if (response.ok) {
        const json = await response.json();
        if (json && typeof json === "object") {
          return json;
        }
      }
    } catch {
      // try next branch
    }
  }
  return null;
}

/**
 * Fetch git tree to analyze repository structure
 */
async function fetchRepoTree(repoName, defaultBranch = "main") {
  const url = `https://api.github.com/repos/${GITHUB_USERNAME}/${repoName}/git/trees/${defaultBranch}?recursive=1`;
  try {
    const response = await fetch(url, { headers: getHeaders() });
    if (response.ok) {
      const data = await response.json();
      if (data && Array.isArray(data.tree)) {
        return data.tree.map((file) => file.path);
      }
    }
  } catch (error) {
    console.warn(`GitHub tree fetch failed for ${repoName}:`, error.message);
  }
  return [];
}

/**
 * Fetch raw file content for specific file path in repo
 */
async function fetchFileContent(repoName, filePath, defaultBranch = "main") {
  const url = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${repoName}/${defaultBranch}/${filePath}`;
  try {
    const response = await fetch(url, { headers: getHeaders() });
    if (response.ok) {
      const text = await response.text();
      return text.length < 50000 ? text : text.slice(0, 50000);
    }
  } catch {
    // fallback ignore
  }
  return "";
}

module.exports = {
  fetchUserRepositories,
  fetchReadme,
  fetchPackageJson,
  fetchRepoTree,
  fetchFileContent,
};
