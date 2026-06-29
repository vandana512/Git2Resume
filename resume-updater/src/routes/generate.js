const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const os = require("os");

const { fetchRepoInfo } = require("../services/github");
const { extractResumeText } = require("../services/resumeParser");
const { generateBullets } = require("../services/llm");

const upload = multer({ storage: multer.memoryStorage() });
const router = express.Router();

router.post("/generate-resume", upload.single("resume"), async (req, res) => {
  try {
    const { repoUrl } = req.body;
    if (!repoUrl) {
      return res.status(400).json({ error: "repoUrl is required" });
    }
    if (!req.file) {
      return res.status(400).json({ error: "Resume file is required" });
    }

    let repoInfo;
    try {
      repoInfo = await fetchRepoInfo(repoUrl);
    } catch (err) {
      return res.status(400).json({ error: `Failed to fetch repo: ${err.message}` });
    }

    const { readme, packageJson } = repoInfo;

    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "resume-"));
    const tempPath = path.join(tempDir, req.file.originalname);
    try {
      fs.writeFileSync(tempPath, req.file.buffer);
    } catch (err) {
      fs.rmSync(tempDir, { recursive: true, force: true });
      return res.status(500).json({ error: "Failed to save uploaded file" });
    }

    let resumeText;
    try {
      resumeText = await extractResumeText(tempPath, req.file.mimetype);
    } catch (err) {
      fs.rmSync(tempDir, { recursive: true, force: true });
      return res.status(400).json({ error: `Failed to parse resume: ${err.message}` });
    }
    fs.rmSync(tempDir, { recursive: true, force: true });

    let bullets;
    try {
      bullets = await generateBullets(readme, packageJson);
    } catch (err) {
      return res.status(500).json({ error: `Failed to generate bullets: ${err.message}` });
    }

    res.json({ bullets, resumeText });
  } catch (err) {
    res.status(500).json({ error: `Unexpected error: ${err.message}` });
  }
});

module.exports = router;
