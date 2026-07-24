"use client";

import { Award } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { content } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Certifications() {
  const { lang } = useLang();
  const t = content[lang].certificationsSection;

  return (
    <section id="certifications" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {t.items.map((item, i) => (
            <Reveal key={item} delay={i * 0.05}>
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-500/30 bg-navy-800/30 p-6 text-center transition-colors hover:border-cyan-400/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-700/60 text-slate-400">
                  <Award size={20} />
                </div>
                <p className="text-sm font-medium text-slate-300">{item}</p>
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                  {t.note}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
