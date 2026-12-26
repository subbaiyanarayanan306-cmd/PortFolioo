
import nodemailer from "nodemailer";

function getTransporter() {
  const user = process.env.GMAIL_USER?.trim();
  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  const owner = process.env.NOTIFY_EMAIL?.trim();

  const missing = [];

  if (!user) missing.push("GMAIL_USER");
  if (!password) missing.push("GMAIL_APP_PASSWORD");
  if (!owner) missing.push("NOTIFY_EMAIL");

  if (missing.length) {
    console.error("Missing email variables:", missing);
    throw new Error(`Missing: ${missing.join(", ")}`);
  }

  return {
    owner,
    transporter: nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass: password,
      },
    }),
  };
}

export async function sendNotification({ name, email, message }) {
  const { owner, transporter } = getTransporter();

  return await transporter.sendMail({
    from: `Portfolio Contact <${process.env.GMAIL_USER.trim()}>`,
    to: owner,
    replyTo: email,
    subject: `New portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
  });
}

export async function sendConfirmation({ name, email, message }) {
  const { owner, transporter } = getTransporter();

  return await transporter.sendMail({
    from: `Portfolio Contact <${process.env.GMAIL_USER.trim()}>`,
    to: email,
    replyTo: owner,
    subject: "Thank you for contacting me!",
    text: `Hi ${name},

Thank you for contacting me.
I have received your message and will reply soon.

Your message:
${message}

Best Regards,
Portfolio Owner`,
  });
}

console.log("GMAIL ENV STATUS:", {
  GMAIL_USER: Boolean(process.env.GMAIL_USER),
  GMAIL_APP_PASSWORD: Boolean(process.env.GMAIL_APP_PASSWORD),
  NOTIFY_EMAIL: Boolean(process.env.NOTIFY_EMAIL),
});
