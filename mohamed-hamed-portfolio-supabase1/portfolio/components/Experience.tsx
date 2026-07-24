"use client";

import { useLang } from "@/lib/i18n";
import { content } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  const { lang } = useLang();
  const t = content[lang].experienceSection;

  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />

        <div className="relative ps-8">
          <div className="absolute start-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-indigo-500 via-violet-500 to-cyan-400" />

          <div className="space-y-10">
            {t.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} className="relative">
                <span className="absolute -start-8 top-1.5 h-4 w-4 rounded-full border-2 border-cyan-400 bg-navy-950 glow-cyan" />
                <div className="glass rounded-2xl p-6">
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                    <span className="font-mono text-xs text-cyan-300">{item.period}</span>
                  </div>
                  <p className="mb-2 text-sm text-slate-400">{item.place}</p>
                  <p className="text-sm leading-relaxed text-slate-300">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
