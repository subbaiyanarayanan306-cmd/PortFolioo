import { Router } from "express";
import Contact from "../models/Contact.js";
import { sendNotification, sendConfirmation } from "../utils/mailer.js";

const router = Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const THANKS = "Thanks! Your message has been sent.";

router.post("/", async (req, res) => {
  const { name = "", email = "", message = "", website = "" } = req.body || {};

  // Honeypot: bots fill the hidden "website" field. Pretend success and stop.
  if (website) {
    return res.status(201).json({ message: THANKS });
  }

  const clean = {
    name: String(name).trim(),
    email: String(email).trim().toLowerCase(),
    message: String(message).trim(),
  };

  if (!clean.name || clean.name.length > 100) {
    return res.status(400).json({ error: "Please enter a valid name." });
  }
  if (!EMAIL_RE.test(clean.email) || clean.email.length > 150) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }
  if (!clean.message || clean.message.length > 2000) {
    return res.status(400).json({ error: "Message must be between 1 and 2000 characters." });
  }

  // Step 1: save to MongoDB
  let doc;
  try {
    doc = await Contact.create({
      ...clean,
      ip: req.ip,
      userAgent: req.get("user-agent"),
    });
  } catch (err) {
    console.error("Save failed:", err.message);
    return res.status(500).json({ error: "Could not send. Please try again.", saved: false });
  }

  // Step 2: notify you by Gmail
  try {
    await sendNotification(clean);
    await Contact.updateOne({ _id: doc._id }, { emailSent: true });
  } catch (err) {
    console.error("Notification failed:", err.message);
    return res.status(502).json({
      error: "Your message was saved, but the notification failed. I will still see it.",
      saved: true,
    });
  }

  // Step 3: confirmation to visitor (runs in background, does not delay the response)
  sendConfirmation(clean)
    .then(() => Contact.updateOne({ _id: doc._id }, { confirmationSent: true }))
    .catch((err) => console.error("Confirmation failed:", err.message));

  return res.status(201).json({ message: THANKS });
});

export default router;
