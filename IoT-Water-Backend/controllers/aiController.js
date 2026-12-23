
const Sensor = require("../models/Sensor");
const {
  analyzeWaterQuality,
  chatAboutWater,
} = require("../services/geminiService");

// ==========================================
// 1. ANALYZE THE LATEST WATER SENSOR DATA
// ==========================================
const analyzeLatestWater = async (req, res) => {
  try {
    // Fetch the latest sensor reading
    const latestSensor = await Sensor.findOne()
      .sort({ createdAt: -1 })
      .lean();

    // Check whether sensor data exists
    if (!latestSensor) {
      return res.status(404).json({
        success: false,
        message: "No sensor data found. Please send sensor readings first.",
      });
    }

    // Send the latest readings to Gemini AI
    const analysis = await analyzeWaterQuality(latestSensor);

    return res.status(200).json({
      success: true,
      sensor: latestSensor,
      analysis,
    });
  } catch (error) {
    console.error("AI water analysis failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to analyze water quality.",
      error: error.message,
    });
  }
};

// ==========================================
// 2. CHAT WITH AI ABOUT WATER QUALITY
// ==========================================
const chatWithAI = async (req, res) => {
  try {
    // Read the user's question
    const message = req.body?.message?.trim();

    // Validate the question
    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Please provide a question.",
      });
    }

    if (message.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Your question must be 2000 characters or fewer.",
      });
    }

    // Fetch the latest sensor readings
    const latestSensor = await Sensor.findOne()
      .sort({ createdAt: -1 })
      .lean();

    // Get an AI response using the question and sensor data
    const answer = await chatAboutWater(message, latestSensor);

    return res.status(200).json({
      success: true,
      answer,
    });
  } catch (error) {
    console.error("AI chat failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to get an AI response.",
      error: error.message,
    });
  }
};

// ==========================================
// 3. EXPORT BOTH CONTROLLER FUNCTIONS
// ==========================================
module.exports = {
  analyzeLatestWater,
  chatWithAI,
};
