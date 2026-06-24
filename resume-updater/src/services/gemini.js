// tailorResume(originalText, repos)
// Sends the original resume text and GitHub repo data to the Gemini API.
// Prompt instructs Gemini to rewrite the resume to highlight relevant
// experience based on the candidate's open-source work.
// Returns the tailored resume text.

// summarizeRepos(repos)
// Sends a list of repos to Gemini to get a concise professional summary
// of the candidate's technical skills and project experience.
// Returns a short markdown paragraph.

module.exports = { tailorResume, summarizeRepos };
