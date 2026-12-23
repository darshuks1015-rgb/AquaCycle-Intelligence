
const express = require("express");
const router = express.Router();

const {
  analyzeLatestWater,
  chatWithAI,
} = require("../controllers/aiController");

// GET: Analyze the latest water sensor readings
router.get("/analyze", analyzeLatestWater);

// POST: Ask AI a question about water quality
router.post("/chat", chatWithAI);

module.exports = router;
