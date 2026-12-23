
const { sendAlertEmail } = require("../services/emailService");

const sendTestEmail = async (req, res) => {
  try {
    const data = await sendAlertEmail({
      subject: "AquaCycle Intelligence - Test Alert",
      text: [
        "This is a test email from AquaCycle Intelligence.",
        "",
        "Your email notification service is configured.",
        "TDS alert threshold: " +
          (process.env.TDS_ALERT_THRESHOLD || "800") +
          " ppm",
        "",
        "This is a test only; no water-quality emergency was detected.",
      ].join("\n"),
      html: `
        <h2>AquaCycle Intelligence</h2>
        <p>Your email notification service is configured.</p>
        <p>TDS alert threshold: ${
          process.env.TDS_ALERT_THRESHOLD || "800"
        } ppm</p>
        <p><em>This is a test only; no water-quality emergency was detected.</em></p>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Test email accepted by Resend.",
      emailId: data?.id,
    });
  } catch (error) {
    console.error("Test email failed:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { sendTestEmail };
