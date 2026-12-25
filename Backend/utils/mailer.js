
import nodemailer from "nodemailer";

const GMAIL_USER = process.env.GMAIL_USER;
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD;
const OWNER = process.env.NOTIFY_EMAIL || GMAIL_USER;

if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
  console.error("Missing Gmail environment variables!");
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_APP_PASSWORD?.replace(/\s/g, ""),
  },
});

export async function verifyMailer() {
  try {
    await transporter.verify();
    console.log("Gmail SMTP connection successful!");
    return true;
  } catch (error) {
    console.error("Gmail SMTP verification failed:", error);
    return false;
  }
}

export async function sendNotification({ name, email, message }) {
  return transporter.sendMail({
    from: `"Portfolio Contact" <${GMAIL_USER}>`,
    to: OWNER,
    replyTo: email,
    subject: `New portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });
}

export async function sendConfirmation({ name, email, message }) {
  return transporter.sendMail({
    from: `"Portfolio Contact" <${GMAIL_USER}>`,
    to: email,
    replyTo: OWNER,
    subject: "Thanks for reaching out",
    text: `Hi ${name},

Thank you for your message. I have received it and will reply soon.

Your message:
${message}`,
  });
}
