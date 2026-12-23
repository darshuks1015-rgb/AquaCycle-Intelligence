
const { Resend } = require("resend");

const getResendClient = () => {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is missing from the backend .env file.");
  }

  return new Resend(process.env.RESEND_API_KEY);
};

const sendAlertEmail = async ({
  subject,
  text,
  html,
}) => {
  const recipient = process.env.ALERT_EMAIL;
  const from = process.env.ALERT_FROM || "onboarding@resend.dev";

  if (!recipient) {
    throw new Error("ALERT_EMAIL is missing from the backend .env file.");
  }

  const resend = getResendClient();

  const { data, error } = await resend.emails.send({
    from,
    to: [recipient],
    subject,
    text,
    html,
  });

  if (error) {
    console.error("Email delivery request failed:", error.message);
    throw new Error("Unable to send alert email: " + error.message);
  }

  console.log("Alert email accepted by Resend:", data?.id);

  return data;
};

module.exports = { sendAlertEmail };
