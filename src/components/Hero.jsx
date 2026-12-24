import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiDownload, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data.js";

// Types out each role in turn, then starts over.
function useTypewriter(words, typeSpeed = 80, pause = 1500) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timeout;
    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      timeout = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? typeSpeed / 2 : typeSpeed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typeSpeed, pause]);

  return text;
}

export default function Hero() {
  const role = useTypewriter(profile.roles);

  return (
    <section id="home" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-24 text-center">
      {/* Animated background blobs */}
      <motion.div animate={{ x: [0, 40, 0], y: [0, 30, 0] }} transition={{ duration: 12, repeat: Infinity }}
        className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-indigo-400/30 blur-3xl dark:bg-indigo-600/20" />
      <motion.div animate={{ x: [0, -40, 0], y: [0, -30, 0] }} transition={{ duration: 14, repeat: Infinity }}
        className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-pink-400/30 blur-3xl dark:bg-pink-600/20" />

      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="rounded-full border border-indigo-200 bg-white/70 px-4 py-1.5 text-sm font-medium text-indigo-600 backdrop-blur dark:border-indigo-500/30 dark:bg-white/5 dark:text-indigo-300">
        Available for Full Stack Developer roles
      </motion.p>

      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-6 text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-7xl">
        Hi, I am{" "}
        <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 bg-clip-text text-transparent">
          {profile.name}
        </span>
      </motion.h1>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        className="mt-5 h-9 text-2xl font-semibold text-slate-700 dark:text-slate-300 md:text-3xl">
        <span>{role}</span>
        <span className="ml-0.5 inline-block w-[3px] animate-pulse bg-indigo-500 align-middle">&nbsp;</span>
      </motion.p>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
        className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
        {profile.intro}
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
        className="mt-10 flex flex-wrap justify-center gap-4">
        <a href="#projects" className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:scale-105">
          View my work
        </a>
        <a href={profile.resume} download className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition hover:scale-105 dark:border-white/10 dark:bg-white/5 dark:text-white">
          <FiDownload /> Download CV
        </a>
        <a href="#contact" className="rounded-xl px-6 py-3 font-semibold text-indigo-600 transition hover:scale-105 dark:text-indigo-300">
          Hire me →
        </a>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
        className="mt-10 flex gap-5 text-slate-500 dark:text-slate-400">
        <a href={profile.github} target="_blank" rel="https://github.com/repos" aria-label="GitHub" className="transition hover:text-indigo-500"><FiGithub size={22} /></a>
        <a href={profile.linkedin} target="_blank" rel="https://www.linkedin.com/in/subbaiya/recent-activity/all/" aria-label="LinkedIn" className="transition hover:text-indigo-500"><FiLinkedin size={22} /></a>
        <a href={`mailto:${profile.email}`} aria-label="Email" className="transition hover:text-indigo-500"><FiMail size={22} /></a>
      </motion.div>

      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity }}
        className="absolute bottom-6 flex h-10 w-6 justify-center rounded-full border-2 border-slate-400 pt-2 dark:border-slate-500">
        <span className="h-2 w-1 rounded-full bg-slate-400" />
      </motion.div>
    </section>
  );
}
