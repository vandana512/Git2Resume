const express = require("express");
const multer = require("multer");

const upload = multer({ storage: multer.memoryStorage() });
const router = express.Router();

// POST /api/generate
// Accepts: GitHub username in JSON body, or an uploaded resume file (PDF/DOCX)
// Returns: a generated PDF resume
router.post("/", upload.single("resume"), async (req, res) => {
  // Extract githubUsername from req.body and uploaded file from req.file
  // Call github service to fetch user repos
  // If a resume file is provided, call resumeParser to extract text
  // Call gemini service to tailor resume content
  // Call pdfGenerator to produce final PDF
  // Stream or return the PDF buffer
  res.status(501).json({ error: "Not implemented" });
});

module.exports = router;
