// parseResumeBuffer(buffer, mimetype)
// Accepts a Buffer and MIME type ("application/pdf" or
// "application/vnd.openxmlformats-officedocument.wordprocessingml.document").
// Uses pdf-parse for PDFs or mammoth for DOCX to extract plain text.
// Returns the extracted text string.

module.exports = { parseResumeBuffer };
