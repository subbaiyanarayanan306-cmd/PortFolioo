import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { FiArrowUp, FiMenu, FiX } from "react-icons/fi";
import { profile } from "./data.js";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Services from "./components/Services.jsx";
import Contact from "./components/Contact.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";

const nav = ["About", "Skills", "Experience", "Projects", "Services", "Contact"];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 transition-colors dark:bg-slate-950 dark:text-slate-200">
      <motion.div style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500" />

      <header className="fixed top-1 z-40 w-full border-b border-transparent backdrop-blur-md dark:border-white/5">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#home" className="text-lg font-bold tracking-tight">
            <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">SN</span>
            <span className="text-slate-900 dark:text-white">.dev</span>
          </a>

          <ul className="hidden items-center gap-6 md:flex">
            {nav.map((n) => (
              <li key={n}>
                <a href={`#${n.toLowerCase()}`}
                   className="text-sm font-medium text-slate-600 transition hover:text-indigo-500 dark:text-slate-300">
                  {n}
                </a>
              </li>
            ))}
            <li><ThemeToggle /></li>
          </ul>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg p-2" aria-label="Toggle menu">
              {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.ul initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="mx-4 mb-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-lg dark:border-white/10 dark:bg-slate-900 md:hidden">
              {nav.map((n) => (
                <li key={n}>
                  <a href={`#${n.toLowerCase()}`} onClick={() => setMenuOpen(false)}
                     className="block rounded-lg px-4 py-3 hover:bg-slate-100 dark:hover:bg-white/5">{n}</a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </header>

      <main className="mx-auto max-w-6xl px-4">
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Contact />
      </main>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-white/10">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, Tailwind and Framer Motion.</p>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-40 rounded-full bg-indigo-600 p-3 text-white shadow-lg hover:bg-indigo-700"
            aria-label="Back to top">
            <FiArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
