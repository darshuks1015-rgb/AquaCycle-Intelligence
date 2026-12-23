const Sensor = require("../models/Sensor");
const { analyzeWaterQuality } = require("./geminiService");
const twilio = require("twilio");

function getTwilioClient() {
    const sid = process.env.TWILIO_ACCOUNT_SID;
    const token = process.env.TWILIO_AUTH_TOKEN;

    if (!sid || !token) {
        throw new Error("Twilio credentials are missing.");
    }

    return twilio(sid, token);
}

function asText(value, fallback = "Not available") {
    if (value === undefined || value === null) return fallback;
    if (typeof value === "string") return value;
    if (typeof value === "number" || typeof value === "boolean") {
        return String(value);
    }
    return JSON.stringify(value);
}

function extractAIText(result) {
    if (typeof result === "string") return result;

    if (!result || typeof result !== "object") {
        return "AI analysis was unavailable.";
    }

    const summary =
        result.summary ||
        result.analysis ||
        result.message ||
        result.text;

    const recommendation =
        result.recommendation ||
        result.recommendations ||
        result.advice;

    const parts = [];

    if (summary) parts.push("Summary: " + asText(summary));
    if (recommendation) {
        parts.push("Recommendation: " + asText(recommendation));
    }

    return parts.length ? parts.join("\n") : JSON.stringify(result);
}

function shorten(value, maxLength = 900) {
    const text = asText(value);
    return text.length > maxLength
        ? text.slice(0, maxLength - 3) + "..."
        : text;
}

async function sendDailyWhatsAppReport() {
    const recipient = process.env.WHATSAPP_TO;
    const sender = process.env.WHATSAPP_FROM;
    const contentSid = process.env.DAILY_REPORT_CONTENT_SID;

    if (!recipient || !sender || !contentSid) {
        throw new Error(
            "Set WHATSAPP_TO, WHATSAPP_FROM and " +
            "DAILY_REPORT_CONTENT_SID in .env."
        );
    }

    const latest = await Sensor.findOne().sort({ createdAt: -1 });

    if (!latest) {
        console.warn("Daily report skipped: no sensor readings found.");
        return null;
    }

    const history = await Sensor.find()
        .sort({ createdAt: -1 })
        .limit(50);

    let analysisResult;

    try {
        analysisResult = await analyzeWaterQuality(latest, history.reverse());
    } catch (error) {
        console.error("Gemini analysis failed:", error.message);
        analysisResult = {
            summary: "AI analysis unavailable.",
            recommendation: "Review readings and verify sensor calibration."
        };
    }

    const summary = shorten(extractAIText(analysisResult), 900);

    const recommendation = shorten(
        analysisResult && typeof analysisResult === "object"
            ? (
                analysisResult.recommendation ||
                analysisResult.recommendations ||
                analysisResult.advice ||
                "Review readings and verify sensor calibration."
            )
            : "Review readings and verify sensor calibration.",
        500
    );

    const reportTime = new Date(
        latest.createdAt || Date.now()
    ).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short"
    });

    const variables = {
        "1": reportTime,
        "2": asText(latest.temperature) + " °C",
        "3": asText(latest.humidity) + " %",
        "4": asText(latest.tds) + " ppm",
        "5": asText(latest.ph),
        "6": summary,
        "7": shorten(recommendation, 500)
    };

    const result = await getTwilioClient().messages.create({
        from: sender,
        to: recipient,
        contentSid: contentSid,
        contentVariables: JSON.stringify(variables)
    });

    console.log("Daily WhatsApp report submitted to Twilio.", {
        messageSid: result.sid,
        status: result.status,
        reportTime: reportTime
    });

    return result;
}

module.exports = { sendDailyWhatsAppReport };