```js
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

const OWNER = process.env.NOTIFY_EMAIL || process.env.GMAIL_USER;

// Notify portfolio owner
export async function sendNotification({ name, email, message }) {
  try {
    return await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: OWNER,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
  } catch (error) {
    console.error("Owner notification failed:", error.message);
    throw error;
  }
}

// Send confirmation to visitor
export async function sendConfirmation({ name, email, message }) {
  try {
    return await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: email,
      replyTo: OWNER,
      subject: "Thanks for reaching out",
      text: `Hi ${name},

Thank you for contacting me. I have received your message and will reply soon.

Your message:
${message}

Regards,
Portfolio Team`,
    });
  } catch (error) {
    console.error("Visitor confirmation failed:", error.message);
    throw error;
  }
}
```
