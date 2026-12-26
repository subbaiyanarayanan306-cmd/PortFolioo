
import nodemailer from "nodemailer";

const OWNER = process.env.NOTIFY_EMAIL;
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;

// Gmail SMTP transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

// Send notification to portfolio owner
export async function sendNotification({ name, email, message }) {
  if (!OWNER || !EMAIL_USER || !EMAIL_PASS) {
    throw new Error("Email environment variables are missing");
  }

  const info = await transporter.sendMail({
    from: `Portfolio Contact <${EMAIL_USER}>`,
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

// Send confirmation to visitor
export async function sendConfirmation({ name, email, message }) {
  if (!EMAIL_USER || !EMAIL_PASS) {
    throw new Error("Email credentials are missing");
  }

  const info = await transporter.sendMail({
    from: `Portfolio Contact <${EMAIL_USER}>`,
    to: email,
    replyTo: OWNER,
    subject: "Thanks for contacting me!",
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
