const axios = require("axios");

const GITHUB_API = "https://api.github.com";

function parseRepoUrl(url) {
  const match = url.match(/github\.com[:/]([^/]+)\/([^/#.]+)/);
  if (!match) throw new Error(`Invalid GitHub URL: ${url}`);
  return { owner: match[1], repo: match[2] };
}

async function fetchRepoInfo(repoUrl) {
  const { owner, repo } = parseRepoUrl(repoUrl);

  const readmeRes = await axios.get(
    `${GITHUB_API}/repos/${owner}/${repo}/readme`,
    { headers: { Accept: "application/vnd.github.v3+json" } }
  );
  const readme = Buffer.from(readmeRes.data.content, "base64").toString("utf-8");

  let packageJson = null;
  try {
    const pkgRes = await axios.get(
      `${GITHUB_API}/repos/${owner}/${repo}/contents/package.json`,
      { headers: { Accept: "application/vnd.github.v3+json" } }
    );
    const raw = Buffer.from(pkgRes.data.content, "base64").toString("utf-8");
    packageJson = JSON.parse(raw);
  } catch (err) {
    if (err.response?.status !== 404) throw err;
  }

  return { readme, packageJson };
}

// fetchUserRepos(username)
// Fetches public repos for a GitHub user via the GitHub REST API.
// Returns an array of { name, description, language, stars, topics, updatedAt }.

// fetchRepoReadme(username, repo)
// Fetches the README content for a specific repo from GitHub.
// Returns the raw markdown string.

// fetchRepoLanguages(username, repo)
// Fetches the language breakdown for a specific repo.
// Returns an object like { JavaScript: 12345, Python: 6789 }.

module.exports = { fetchRepoInfo, fetchUserRepos, fetchRepoReadme, fetchRepoLanguages };
