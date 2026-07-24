"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { content } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="glass rounded-2xl p-5 transition-shadow hover:glow-cyan">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-medium text-white">{name}</span>
          <span className="font-mono text-xs text-cyan-300">{level}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-navy-700">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
          />
        </div>
      </div>
    </Reveal>
  );
}

export default function Skills() {
  const { lang } = useLang();
  const t = content[lang].skillsSection;

  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />

        <Reveal>
          <p className="mb-6 font-mono text-xs uppercase tracking-widest text-cyan-300">
            {t.mainLabel}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.main.map((skill, i) => (
            <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={(i % 6) * 0.05} />
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mb-6 mt-16 font-mono text-xs uppercase tracking-widest text-cyan-300">
            {t.secondaryLabel}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.secondaryBars.map((skill, i) => (
            <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={(i % 6) * 0.05} />
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mb-4 mt-14 font-mono text-xs uppercase tracking-widest text-slate-400">
            {t.tertiaryLabel}
          </p>
          <div className="flex flex-wrap gap-3">
            {t.secondary.map((s) => (
              <span
                key={s}
                className="rounded-full border border-slate-500/25 bg-navy-800/50 px-4 py-2 text-sm text-slate-300"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
