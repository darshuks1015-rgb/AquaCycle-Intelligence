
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

const live = process.env.LIVE_DASHBOARD === "true";
if (!live) app.use(cors());
if (live) {
    const path = require("node:path");
    const crypto = require("node:crypto");
    const dist = path.resolve(__dirname, "../Iot-water-Frontend/dist");
    const matches = (value, secret) => {
        if (!secret || !value) return false;
        const a = Buffer.from(value), b = Buffer.from(secret);
        return a.length === b.length && crypto.timingSafeEqual(a, b);
    };
    app.get("/healthz", (_, res) => res.send("OK"));
    app.use(express.static(dist));
    app.get(/^\/(?!api(?:\/|$)).*/, (_, res) => res.sendFile(path.join(dist, "index.html")));
    app.use("/api", (req, res, next) => {
        if (req.method === "GET" && /^\/sensor\/(latest|history)$/.test(req.path)) return next();
        if (req.method === "POST" && /^\/sensor\/?$/.test(req.path)) {
            if (matches(req.get("X-Device-Key"), process.env.DEVICE_KEY)) return next();
            return res.sendStatus(403);
        }
        if (req.get("Sec-Fetch-Site") === "cross-site") return res.sendStatus(403);
        const password = process.env.OPERATOR_PASSWORD;
        const expected = password && "Basic " + Buffer.from("operator:" + password).toString("base64");
        if (matches(req.get("authorization"), expected)) return next();
        res.set("WWW-Authenticate", 'Basic realm="AquaCycle operator"');
        return res.status(401).json({message:"Operator access required"});
    });
}
app.use(express.json());

// ================= ROUTES =================

if (!live) app.get("/", (req, res) => {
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
            if (!live || process.env.ENABLE_REPORTS === "true") startDailyReportScheduler();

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

if (require.main === module) startServer();
module.exports = app;
module.exports.startServer = startServer;
