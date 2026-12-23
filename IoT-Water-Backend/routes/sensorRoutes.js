const express = require("express");

const router = express.Router();

const {
    receiveSensorData,
    getLatestSensorData,
    getSensorHistory,
} = require("../controllers/sensorController");

// POST - ESP32 sends data
router.post("/", receiveSensorData);

// GET - Latest sensor reading
router.get("/latest", getLatestSensorData);

// GET - Last 50 readings
router.get("/history", getSensorHistory);

module.exports = router;