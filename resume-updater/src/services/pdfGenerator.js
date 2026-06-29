const puppeteer = require('puppeteer');

function resumeHtml(text) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: Arial, Helvetica, sans-serif;
      margin: 40px;
      line-height: 1.5;
      color: #222;
      font-size: 12pt;
    }
    pre {
      font-family: Arial, Helvetica, sans-serif;
      white-space: pre-wrap;
      margin: 0;
    }
  </style>
</head>
<body>
  <pre>${text}</pre>
</body>
</html>`;
}

async function generatePdf(htmlContent) {
  const browser = await puppeteer.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: 'domcontentloaded' });
    return await page.pdf({ format: 'A4', printBackground: true });
  } finally {
    await browser.close();
  }
}

async function generatePDF(resumeText) {
  const html = resumeHtml(resumeText);
  return generatePdf(html);
}

module.exports = { generatePDF, generatePdf, resumeHtml };
