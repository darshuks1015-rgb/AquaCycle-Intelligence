
const cron = require("node-cron");
const {
    sendDailyWhatsAppReport,
} = require("./dailyWhatsAppReportService");

function startDailyReportScheduler() {
    const schedule = process.env.DAILY_REPORT_CRON || "0 9 * * *";
    const timezone = process.env.DAILY_REPORT_TIMEZONE || "Asia/Kolkata";

    if (!cron.validate(schedule)) {
        throw new Error(`Invalid daily report schedule: ${schedule}`);
    }

    cron.schedule(
        schedule,
        async () => {
            console.log("Starting scheduled AquaCycle WhatsApp report...");

            try {
                await sendDailyWhatsAppReport();
            } catch (error) {
                console.error(
                    "Daily WhatsApp report failed:",
                    error.message
                );
            }
        },
        { timezone }
    );

    console.log(
        `Daily WhatsApp report scheduled: ${schedule} (${timezone})`
    );
}

module.exports = { startDailyReportScheduler };
