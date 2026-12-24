import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiX } from "react-icons/fi";
import { projects } from "../data.js";
import Reveal, { SectionTitle } from "./Reveal.jsx";

const filters = [
  { id: "all", label: "All" },
  { id: "personal", label: "Personal" },
  { id: "bootcamp", label: "Bootcamp" },
];

function LinkButton({ href, label, icon: Icon }) {
  if (!href) {
    return (
      <span className="flex items-center gap-2 rounded-lg border border-dashed border-slate-300 px-4 py-2 text-sm text-slate-400 dark:border-white/20">
        <Icon /> {label}: coming soon
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer"
       className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
      <Icon /> {label}
    </a>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-sm">
      <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">{project.type}</p>
            <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{project.name}</h3>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-white/10"><FiX size={20} /></button>
        </div>
        <p className="mt-4 text-slate-600 dark:text-slate-300">{project.summary}</p>
        <h4 className="mt-6 font-semibold text-slate-900 dark:text-white">Key features</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-300">
          {project.features.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <h4 className="mt-6 font-semibold text-slate-900 dark:text-white">My contribution</h4>
        <p className="mt-2 text-slate-600 dark:text-slate-300">{project.contribution}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <span key={t} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">{t}</span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton href={project.live} label="Live demo" icon={FiExternalLink} />
          <LinkButton href={project.github} label="GitHub" icon={FiGithub} />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(null);
  const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20">
      <SectionTitle eyebrow="Portfolio" title="Featured projects"
        subtitle="Personal projects are built on my own. Bootcamp projects were built during my MERN training at Error Makes Clever." />

      <Reveal className="mb-10 flex justify-center gap-2">
        {filters.map((f) => (
          <button key={f.id} onClick={() => setFilter(f.id)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${filter === f.id
              ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30"
              : "bg-white text-slate-600 hover:bg-slate-100 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"}`}>
            {f.label}
          </button>
        ))}
      </Reveal>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.article key={p.slug} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }} whileHover={{ y: -6 }}
              onClick={() => setActive(p)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-2xl dark:border-white/10 dark:bg-white/5">
              <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500">
                {p.image ? (
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover transition group-hover:scale-105" />
                ) : (
                  <span className="text-4xl font-extrabold text-white/90">{p.name.split(" ").map((w) => w[0]).join("").slice(0, 3)}</span>
                )}
                <span className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                  {p.category === "personal" ? "Personal" : "Bootcamp"}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">{p.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <span key={t} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-700 dark:bg-white/10 dark:text-slate-300">{t}</span>
                  ))}
                </div>
                <p className="mt-4 text-sm font-medium text-indigo-500">View details →</p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
