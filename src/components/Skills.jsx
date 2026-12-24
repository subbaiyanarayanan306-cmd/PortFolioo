import { motion } from "framer-motion";
import { FiBarChart2, FiDatabase, FiLayout, FiServer, FiTool } from "react-icons/fi";
import { skillGroups } from "../data.js";
import Reveal, { SectionTitle } from "./Reveal.jsx";

const icons = { FiLayout, FiServer, FiDatabase, FiTool, FiBarChart2 };

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <SectionTitle eyebrow="What I work with" title="Skills & tools" subtitle="The technologies I use to ship full-stack products." />
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((g, gi) => {
          const Icon = icons[g.icon] || FiTool;
          return (
            <Reveal key={g.title} delay={gi * 0.1}>
              <motion.div whileHover={{ y: -6 }}
                className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-white/5">
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-xl bg-indigo-100 p-2.5 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300"><Icon size={20} /></div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{g.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((item, i) => (
                    <motion.span key={item}
                      initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                      className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200">
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
