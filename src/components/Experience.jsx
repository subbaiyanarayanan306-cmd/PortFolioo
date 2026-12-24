import { motion } from "framer-motion";
import { experience } from "../data.js";
import Reveal, { SectionTitle } from "./Reveal.jsx";

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <SectionTitle eyebrow="My journey" title="Experience & education" />
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute bottom-0 left-4 top-0 w-0.5 bg-gradient-to-b from-indigo-500 via-violet-500 to-pink-500 md:left-1/2" />
        {experience.map((e, i) => (
          <Reveal key={e.role} delay={i * 0.1} y={40}>
            <div className={`relative mb-10 pl-12 md:w-1/2 md:pl-0 ${i % 2 === 0 ? "md:pr-10" : "md:ml-auto md:pl-10"}`}>
              <span className="absolute left-2.5 top-2 h-4 w-4 rounded-full border-4 border-indigo-500 bg-white dark:bg-slate-950 md:-left-2 md:top-1/2 md:-translate-y-1/2" style={i % 2 === 1 ? { left: "auto" } : {}} />
              <motion.div whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">{e.period}</p>
                <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">{e.role}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{e.org}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </motion.div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
