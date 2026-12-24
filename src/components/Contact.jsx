import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { profile } from "../data.js";
import Reveal, { SectionTitle } from "./Reveal.jsx";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" }); // website = honeypot
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);
  const submitting = useRef(false);

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setSending(true);
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        // The API can save the message even when a notification provider fails.
        if (data.saved) setForm({ name: "", email: "", message: "", website: "" });
        throw new Error(data.error || "Something went wrong.");
      }
      showToast("ok", data.message);
      setForm({ name: "", email: "", message: "", website: "" });
    } catch (err) {
      showToast("error", err.message || "Could not send. Please try again.");
    } finally {
      submitting.current = false;
      setSending(false);
    }
  };

  const input = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white";

  const links = [
    { icon: FiMail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: FiPhone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: FaWhatsapp, label: "WhatsApp me", href: profile.whatsapp },
    { icon: FiLinkedin, label: "LinkedIn", href: profile.linkedin },
    { icon: FiGithub, label: "GitHub", href: profile.github },
    { icon: FiMapPin, label: profile.location, href: null },
  ];

  return (
    <section id="contact" className="py-20">
      <SectionTitle eyebrow="Let's talk" title="Get in touch" subtitle="Have a project or a role in mind? Send a message and I will reply soon." />
      <div className="grid gap-10 md:grid-cols-5">
        <Reveal className="space-y-3 md:col-span-2">
          {links.map(({ icon: Icon, label, href }) => {
            const inner = (
              <>
                <span className="rounded-lg bg-indigo-100 p-2 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300"><Icon size={18} /></span>
                <span className="truncate text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
              </>
            );
            return href ? (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                 className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:translate-x-1 hover:shadow-md dark:border-white/10 dark:bg-white/5">{inner}</a>
            ) : (
              <div key={label} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">{inner}</div>
            );
          })}
        </Reveal>

        <Reveal delay={0.2} className="md:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className={input} placeholder="Your name" name="name" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} required maxLength={100} />
              <input className={input} type="email" placeholder="Your email" name="email" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} required maxLength={150} />
            </div>
            <textarea className={input} rows={6} placeholder="Tell me about your project or role" name="message" value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })} required maxLength={2000} />
            {/* Hidden honeypot field for bots */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })} className="hidden" />
            <button type="submit" disabled={sending} aria-busy={sending}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:scale-[1.01] disabled:opacity-60">
              {sending ? "Sending..." : "Send message"}
            </button>
          </form>
        </Reveal>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
            role="status"
            className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl px-6 py-3 text-sm font-medium text-white shadow-xl ${toast.type === "ok" ? "bg-emerald-600" : "bg-red-600"}`}>
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
