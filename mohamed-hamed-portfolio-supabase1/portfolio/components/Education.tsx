"use client";

import { GraduationCap } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { content } from "@/lib/content";
import Reveal from "./Reveal";

export default function Education() {
  const { lang } = useLang();
  const t = content[lang].educationSection;

  return (
    <section className="relative py-4">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <div className="flex flex-col items-start gap-5 rounded-2xl glass-strong p-8 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-navy-950">
              <GraduationCap size={26} />
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                {t.eyebrow}
              </span>
              <h3 className="mt-1 font-display text-xl font-semibold text-white">{t.title}</h3>
              <p className="mt-1 text-sm text-slate-400">
                {t.place} • {t.period}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
