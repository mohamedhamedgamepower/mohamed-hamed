"use client";

import { Quote } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { content } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Testimonials() {
  const { lang } = useLang();
  const t = content[lang].testimonialsSection;

  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <p className="-mt-8 mb-10 text-center font-mono text-xs text-slate-500">{t.note}</p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="relative h-full rounded-2xl glass p-7 opacity-70">
                <Quote className="mb-4 text-cyan-400/50" size={24} />
                <p className="mb-6 text-sm italic leading-relaxed text-slate-300">{item.quote}</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-700 font-mono text-xs text-slate-400">
                    ?
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
