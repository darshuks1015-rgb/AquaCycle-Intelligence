
const Sensor = require("../models/Sensor");
//const { checkTDSAlert } = require("../services/tdsAlertService");
const {
    checkTemperatureAlert
} = require("../services/temperatureAlertService");

// Receive and save sensor data from ESP32
const receiveSensorData = async (req, res) => {
    try {
        const { temperature, humidity, tds, ph } = req.body;

        console.log("==================================");
        console.log("Data Received from ESP32");
        console.log("Temperature :", temperature);
        console.log("Humidity    :", humidity);
        console.log("TDS         :", tds);
        console.log("pH          :", ph);
        console.log("==================================");

        // Save sensor reading to MongoDB
        const sensor = await Sensor.create({
            temperature,
            humidity,
            tds,
            ph,
        });

        console.log("MongoDB SAVE SUCCESS:", sensor._id);

        // Trigger the email alert after saving the reading.
        // Email failures must not interrupt sensor data collection.
        // checkTDSAlert(sensor).catch((error) => {
        //     console.error("TDS alert check failed:", error.message);
        // });

        checkTemperatureAlert(sensor).catch((error) => {
    console.error("Temperature alert check failed:", error.message);
});

        // Respond to the ESP32
        return res.status(201).json({
            success: true,
            message: "Sensor Data Saved Successfully",
            data: sensor,
        });

    } catch (error) {
        console.error("Sensor data save failed:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get the latest sensor reading
const getLatestSensorData = async (req, res) => {
    try {
        const latestData = await Sensor.findOne()
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            data: latestData,
        });

    } catch (error) {
        console.error("Failed to fetch latest sensor data:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get the latest 50 sensor readings in chronological order
const getSensorHistory = async (req, res) => {
    try {
        const history = await Sensor.find()
            .sort({ createdAt: -1 })
            .limit(50);

        history.reverse();

        return res.status(200).json({
            success: true,
            count: history.length,
            data: history,
        });

    } catch (error) {
        console.error("Failed to fetch sensor history:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    receiveSensorData,
    getLatestSensorData,
    getSensorHistory,
};
