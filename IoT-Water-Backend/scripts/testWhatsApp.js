
require("dotenv").config();

const twilio = require("twilio");

async function main() {
    try {
        const client = twilio(
            process.env.TWILIO_ACCOUNT_SID,
            process.env.TWILIO_AUTH_TOKEN
        );

        const result = await client.messages.create({
            to: process.env.WHATSAPP_TO,
            from: process.env.WHATSAPP_FROM,
            contentSid: process.env.DAILY_REPORT_CONTENT_SID,
            contentVariables: JSON.stringify({
                "1": "12/1",
                "2": "3pm"
            })
        });

        console.log("WhatsApp test accepted by Twilio.");
        console.log("Message SID:", result.sid);
        console.log("Status:", result.status);
    } catch (error) {
        console.error("WhatsApp test failed:", error.message);
        console.error("Error code:", error.code);
        console.error("HTTP status:", error.status);
        console.error("More info:", error.moreInfo);
    }
}

main();
