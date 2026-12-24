import { motion } from "framer-motion";
import * as Icons from "react-icons/fi";
import { services } from "../data.js";
import Reveal, { SectionTitle } from "./Reveal.jsx";

export default function Services() {
  return (
    <section id="services" className="py-20">
      <SectionTitle eyebrow="How I can help" title="Services I offer" subtitle="Clear deliverables, not just a job title. Tell me what you need and I will build it." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => {
          const Icon = Icons[s.icon] || Icons.FiStar;
          return (
            <Reveal key={s.name} delay={(i % 4) * 0.08}>
              <motion.div whileHover={{ y: -6 }}
                className="group h-full rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-white/5">
                <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 p-3 text-white transition group-hover:rotate-6">
                  <Icon size={22} />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{s.name}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{s.desc}</p>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
