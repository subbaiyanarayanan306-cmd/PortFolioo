import { profile } from "../data.js";
import Reveal, { SectionTitle } from "./Reveal.jsx";

export default function About() {
  return (
    <section id="about" className="py-20">
      <SectionTitle eyebrow="Who I am" title="About me" />
      <div className="grid items-center gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <div className="relative mx-auto flex h-64 w-64 items-center justify-center">
            {/* Gradient glow */}
            <div className="absolute inset-0 animate-spin rounded-full bg-gradient-to-tr from-indigo-500 via-violet-500 to-pink-500 opacity-80 blur-sm [animation-duration:8s]" />

            {/* Profile image container */}
            <div className="relative h-60 w-60 overflow-hidden rounded-full border-6 border-white/10 bg-white dark:bg-slate-[#87CEEB]">
              <img
                src="https://res.cloudinary.com/pr1dufpj/image/upload/f_auto,q_auto/subbu_1"
                alt="Subbaiya - MERN Stack Developer"
                className="h-full w-full rounded-full object-cover object-top"
              />
            </div>
          </div>
        </Reveal>

        <Reveal
          delay={0.2}
          className="space-y-4 text-lg leading-relaxed text-slate-600 dark:text-slate-400 md:col-span-3"
        >
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="pt-2 text-sm font-medium text-slate-500">
            🎓 {profile.education}
          </p>
          <p className="text-sm font-medium text-slate-500">
            📍 {profile.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
