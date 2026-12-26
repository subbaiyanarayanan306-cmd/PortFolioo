
import nodemailer from "nodemailer";

// Render environment variables
const GMAIL_USER = process.env.GMAIL_USER;
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD;
const OWNER = process.env.NOTIFY_EMAIL;

// Gmail SMTP transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_APP_PASSWORD,
  },
});

// Send notification to portfolio owner
export async function sendNotification({ name, email, message }) {
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !OWNER) {
    throw new Error("Gmail environment variables are missing");
  }

  const info = await transporter.sendMail({
    from: `Portfolio Contact <${GMAIL_USER}>`,
    to: OWNER,
    replyTo: email,
    subject: `New portfolio message from ${name}`,
    text: `
Name: ${name}
Email: ${email}

Message:
${message}
    `,
  });

  return info;
}

// Send confirmation email to visitor
export async function sendConfirmation({ name, email, message }) {
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !OWNER) {
    throw new Error("Gmail environment variables are missing");
  }

  const info = await transporter.sendMail({
    from: `Portfolio Contact <${GMAIL_USER}>`,
    to: email,
    replyTo: OWNER,
    subject: "Thank you for contacting me!",
    text: `
Hi ${name},

Thank you for contacting me.

I have received your message and will get back to you soon.

Your message:
${message}

Best Regards,
Portfolio Owner
    `,
  });

  return info;
}
