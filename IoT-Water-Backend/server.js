
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const sensorRoutes = require("./routes/sensorRoutes");
const aiRoutes = require("./routes/aiRoutes");
const alertRoutes = require("./routes/alertRoutes");

const {
    startDailyReportScheduler,
} = require("./services/dailyReportScheduler");

const app = express();

// ================= MIDDLEWARE =================

app.use(cors());
app.use(express.json());

// ================= ROUTES =================

app.get("/", (req, res) => {
    res.send("IoT Water Quality Backend is Running...");
});

app.use("/api/ai", aiRoutes);
app.use("/api/sensor", sensorRoutes);
app.use("/api/alerts", alertRoutes);

// ================= SERVER CONFIGURATION =================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        // Connect to MongoDB before starting the server.
        await connectDB();

        const server = app.listen(PORT, "0.0.0.0", () => {
            console.log("\n======================================");
            console.log("  IoT WATER QUALITY BACKEND STARTED");
            console.log("======================================");
            console.log(`Server port: ${PORT}`);
            console.log(`Local URL: http://localhost:${PORT}`);
            console.log(`Sensor endpoint: /api/sensor`);
            console.log(`AI endpoint: /api/ai`);
            console.log(`Alerts endpoint: /api/alerts`);

            // Register the daily WhatsApp report schedule.
            startDailyReportScheduler();

            console.log("Waiting for ESP32 sensor data...");
            console.log("======================================\n");
        });

        server.on("error", (error) => {
            console.error("HTTP server error:", error.message);
        });

    } catch (error) {
        console.error("Backend startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
