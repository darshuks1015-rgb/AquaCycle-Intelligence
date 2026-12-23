
const { GoogleGenAI } = require("@google/genai");

// ==========================================
// 1. INITIALIZE GEMINI AI
// ==========================================
if (!process.env.GEMINI_API_KEY) {
  console.warn(
    "Warning: GEMINI_API_KEY is missing. Check your backend .env file."
  );
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const MODEL_NAME = "gemini-3.8-flash";

// ==========================================
// 2. ANALYZE WATER QUALITY
// ==========================================
const analyzeWaterQuality = async (sensorData, history = []) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing.");
  }

  if (!sensorData) {
    throw new Error("Sensor data is required for water analysis.");
  }

  const prompt = `
You are AquaCycle AI, an assistant for an IoT project monitoring
RO reject water for potential gardening and hydroponics reuse.

LATEST SENSOR READINGS:
${JSON.stringify(sensorData, null, 2)}

RECENT SENSOR HISTORY:
${JSON.stringify(history, null, 2)}

Analyze the latest readings and recent history.

Instructions:
- Use the actual supplied sensor readings.
- Do not invent missing measurements or trends.
- Treat implausible readings and sudden changes as possible sensor issues.
- Do not declare water safe based only on temperature, humidity, pH and TDS.
- Distinguish measured values from assumptions.
- Recommend practical checks and calibration when appropriate.
- Return ONLY valid JSON without Markdown code fences.

Use exactly this JSON structure:
{
  "status": "Good, Warning, or Critical",
  "score": 0,
  "summary": "Short summary of the readings",
  "trend": "Observed trend, or insufficient history",
  "issues": [
    "Issue or uncertainty identified from the data"
  ],
  "recommendation": "Practical next step"
}

Scoring guidance:
- Score must be an integer from 0 to 100.
- A lower score indicates greater concern or unreliable readings.
- Do not treat this score as a certified water-safety measurement.
- Set status based on the observed readings and their reliability.
`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
  });

  const responseText = response.text?.trim();

  if (!responseText) {
    throw new Error("Gemini returned an empty water analysis.");
  }

  // Remove Markdown fences if Gemini includes them
  const cleanedText = responseText
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  let analysis;

  try {
    analysis = JSON.parse(cleanedText);
  } catch (error) {
    console.error("Gemini returned invalid JSON:", responseText);
    throw new Error("Gemini returned an invalid water analysis format.");
  }

  // Validate the expected response structure
  const validStatuses = ["Good", "Warning", "Critical"];

  if (
    !validStatuses.includes(analysis.status) ||
    typeof analysis.score !== "number" ||
    !Number.isFinite(analysis.score) ||
    analysis.score < 0 ||
    analysis.score > 100 ||
    typeof analysis.summary !== "string" ||
    typeof analysis.trend !== "string" ||
    !Array.isArray(analysis.issues) ||
    typeof analysis.recommendation !== "string"
  ) {
    throw new Error("Gemini returned an incomplete water analysis.");
  }

  return analysis;
};

// ==========================================
// 3. CHAT WITH AQUACYCLE AI
// ==========================================
const chatAboutWater = async (message, sensorData) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing.");
  }

  if (!message || typeof message !== "string" || !message.trim()) {
    throw new Error("A valid question is required.");
  }

  const prompt = `
You are AquaCycle AI, an assistant for an IoT project monitoring
RO reject water for potential gardening and hydroponics reuse.

LATEST SENSOR READINGS:
${JSON.stringify(sensorData || {}, null, 2)}

USER QUESTION:
${message.trim()}

Instructions:
- Answer the user's question clearly and practically.
- Use the provided readings when relevant.
- Do not invent missing measurements.
- Explain uncertainty and sensor-calibration limitations.
- Do not claim the water is safe based only on temperature,
  humidity, pH and TDS.
- If no sensor readings are available, clearly say so.
- Keep the answer concise and useful.
`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
  });

  if (!response.text?.trim()) {
    throw new Error("Gemini returned an empty response.");
  }

  return response.text.trim();
};

// ==========================================
// 4. EXPORT BOTH FUNCTIONS
// ==========================================
module.exports = {
  analyzeWaterQuality,
  chatAboutWater,
};
