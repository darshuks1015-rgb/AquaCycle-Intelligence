
// const { sendAlertEmail } = require("./emailService");

// const THRESHOLD = Number(process.env.TDS_ALERT_THRESHOLD || 800);
// const COOLDOWN_MS =
//   Number(process.env.ALERT_COOLDOWN_MINUTES || 30) * 60 * 1000;

// let alertActive = false;
// let lastAlertTime = 0;

// async function checkTDSAlert(sensor) {
//   const tds = Number(sensor?.tds);

//   // Ignore missing or invalid readings.
//   if (!Number.isFinite(tds) || tds < 0) {
//     console.warn("Skipping TDS alert check: invalid reading.");
//     return;
//   }

//   // Reset the alert when TDS returns to the safe threshold.
//   if (tds <= THRESHOLD) {
//     alertActive = false;
//     return;
//   }

//   const now = Date.now();

//   // Alert only on a new threshold crossing or after cooldown.
//   const isNewAlert = !alertActive;
//   const cooldownPassed = now - lastAlertTime >= COOLDOWN_MS;

//   if (!isNewAlert && !cooldownPassed) {
//     return;
//   }

//   // Set state before sending to avoid duplicate concurrent emails.
//   alertActive = true;
//   lastAlertTime = now;

//   const timestamp = new Date().toLocaleString("en-IN", {
//     timeZone: "Asia/Kolkata",
//   });

//   try {
//     await sendAlertEmail({
//       subject: `AquaCycle Alert: High TDS (${tds} ppm)`,
//       text: [
//         "AquaCycle Intelligence - Water Quality Alert",
//         "",
//         `Current TDS: ${tds} ppm`,
//         `Alert threshold: ${THRESHOLD} ppm`,
//         `Recorded at: ${timestamp}`,
//         "",
//         "The measured TDS is above the configured threshold.",
//         "Please inspect the RO reject-water sample and verify the sensor reading.",
//       ].join("\n"),
//       html: `
//         <h2>AquaCycle Intelligence</h2>
//         <h3>High TDS Alert</h3>
//         <p><strong>Current TDS:</strong> ${tds} ppm</p>
//         <p><strong>Configured threshold:</strong> ${THRESHOLD} ppm</p>
//         <p><strong>Recorded at:</strong> ${timestamp} (IST)</p>
//         <p>The reading is above the configured threshold.
//         Verify the sensor and water sample before taking action.</p>
//       `,
//     });

//     console.log(`TDS alert email sent for ${tds} ppm.`);
//   } catch (error) {
//     // Do not allow email failures to break sensor ingestion.
//     console.error("TDS alert email failed:", error.message);
//   }
// }

// module.exports = { checkTDSAlert };




//FOR TEMPERATURE

const { sendAlertEmail } = require("./emailService");

const THRESHOLD = Number(
    process.env.TEMPERATURE_ALERT_THRESHOLD || 35
);

const COOLDOWN_MS =
    Number(process.env.ALERT_COOLDOWN_MINUTES || 30) *
    60 * 1000;

let alertActive = false;
let lastAlertTime = 0;

async function checkTemperatureAlert(sensor) {
    const temperature = Number(sensor?.temperature);

    if (!Number.isFinite(temperature)) {
        console.warn("Invalid temperature reading.");
        return;
    }

    if (temperature <= THRESHOLD) {
        alertActive = false;
        return;
    }

    const now = Date.now();
    const isNewAlert = !alertActive;
    const cooldownPassed = now - lastAlertTime >= COOLDOWN_MS;

    if (!isNewAlert && !cooldownPassed) {
        return;
    }

    alertActive = true;
    lastAlertTime = now;

    try {
        await sendAlertEmail({
            subject: `AquaCycle Alert: High Temperature (${temperature}°C)`,
            text: [
                "AquaCycle Intelligence - Temperature Alert",
                "",
                `Current temperature: ${temperature}°C`,
                `Configured threshold: ${THRESHOLD}°C`,
                `Recorded at: ${new Date().toLocaleString("en-IN", {
                    timeZone: "Asia/Kolkata"
                })}`,
                "",
                "The temperature exceeds the configured threshold.",
                "Please verify the sensor reading and water sample."
            ].join("\n"),
            html: `
                <h2>AquaCycle Intelligence</h2>
                <h3>High Temperature Alert</h3>
                <p><strong>Current temperature:</strong> ${temperature}°C</p>
                <p><strong>Threshold:</strong> ${THRESHOLD}°C</p>
                <p>Please verify the sensor reading and water sample.</p>
            `
        });

        console.log(`Temperature alert sent: ${temperature}°C`);
    } catch (error) {
        console.error("Temperature alert failed:", error.message);
    }
}

module.exports = { checkTemperatureAlert };

