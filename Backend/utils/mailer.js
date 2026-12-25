
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

const OWNER = process.env.NOTIFY_EMAIL || process.env.GMAIL_USER;

export function sendNotification({ name, email, message }) {
  return transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
    to: OWNER,
    replyTo: email,
    subject: `New portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });
}

export function sendConfirmation({ name, email, message }) {
  return transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
    to: email,
    replyTo: OWNER,
    subject: "Thanks for reaching out",
    text: `Hi ${name},\n\nThank you for your message. I have received it and will reply soon.\n\nYour message:\n${message}`,
  });
}
