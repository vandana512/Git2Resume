const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.GROK_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

async function generateContent(prompt) {
  const completion = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
  });
  return completion.choices[0].message.content;
}

function stripCodeFences(text) {
  return text.replace(/```(?:json)?\s*([\s\S]*?)```/g, "$1").trim();
}

function extractJsonArray(text) {
  const cleaned = stripCodeFences(text);
  const match = cleaned.match(/\[[\s\S]*\]/);
  if (!match) throw new Error("No JSON array found in response");
  return JSON.parse(match[0]);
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
    const parsed = extractJsonArray(raw);
    if (!Array.isArray(parsed)) throw new Error("Response was not a JSON array");
    return parsed;
  } catch (err) {
    throw new Error(`generateBullets failed: ${err.message}`);
  }
}

module.exports = { generateBullets };
