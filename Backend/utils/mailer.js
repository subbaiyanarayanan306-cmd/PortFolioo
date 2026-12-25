
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const OWNER = process.env.NOTIFY_EMAIL;
const FROM_EMAIL = process.env.FROM_EMAIL;

export async function sendNotification({ name, email, message }) {
  if (!FROM_EMAIL) {
    throw new Error("FROM_EMAIL is missing in Render Environment");
  }

  if (!OWNER) {
    throw new Error("NOTIFY_EMAIL is missing in Render Environment");
  }

  const { data, error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: [OWNER],
    replyTo: email,
    subject: `New portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function sendConfirmation({ name, email, message }) {
  const { data, error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: [email],
    replyTo: OWNER,
    subject: "Thanks for reaching out",
    text: `Hi ${name},

Thank you for your message. I have received your message and will reply soon.

Your message:
${message}`,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
