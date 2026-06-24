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
