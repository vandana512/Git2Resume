const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

async function generateContent(prompt) {
  const result = await model.generateContent(prompt);
  return result.response.text();
}

function stripCodeFences(text) {
  return text.replace(/```(?:json)?\s*([\s\S]*?)```/g, "$1").trim();
}

async function generateBullets(readme, packageJson) {
  const prompt = `Given this repo README and package.json, write 3-5 resume bullet points.
Each bullet starts with a strong action verb, mentions specific technologies used,
and focuses on technical scope. Do not invent metrics not present in the data.
README: ${readme}
package.json: ${JSON.stringify(packageJson)}
Return only the bullet points as a JSON array of strings, nothing else.
Do not wrap in markdown code blocks.`;

  try {
    const raw = await generateContent(prompt);
    const clean = stripCodeFences(raw);
    const parsed = JSON.parse(clean);
    if (!Array.isArray(parsed)) throw new Error("Response was not a JSON array");
    return parsed;
  } catch (err) {
    throw new Error(`generateBullets failed: ${err.message}`);
  }
}

async function mergeIntoResume(resumeText, bullets) {
  const prompt = `Here is a resume (plain text) and new project bullet points to add.
Insert these bullets as a new project entry in the Projects section
(or create one if it doesn't exist), matching the formatting style,
verb tense, and bullet length of the existing resume.
Resume: ${resumeText}
New bullets: ${JSON.stringify(bullets)}
Return only the full updated resume as plain text, nothing else.
Do not wrap in markdown code blocks.`;

  try {
    return await generateContent(prompt);
  } catch (err) {
    throw new Error(`mergeIntoResume failed: ${err.message}`);
  }
}

module.exports = { generateBullets, mergeIntoResume };
