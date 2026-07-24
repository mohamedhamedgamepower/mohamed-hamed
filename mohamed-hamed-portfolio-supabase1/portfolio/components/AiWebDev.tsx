"use client";

import { Sparkles, Wand2, Zap } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { content } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const icons = [Sparkles, Wand2, Zap];

export default function AiWebDev() {
  const { lang } = useLang();
  const t = content[lang].aiWebSection;

  return (
    <section id="ai-web-dev" className="relative py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[110px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <Reveal>
          <p className="mx-auto -mt-8 mb-14 max-w-2xl text-center text-slate-400">{t.subtitle}</p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="group relative h-full overflow-hidden rounded-2xl glass p-7 transition-all hover:-translate-y-1.5 hover:glow-indigo">
                  <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-indigo-500/20 to-cyan-400/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-400/20 text-cyan-300 transition-all duration-300 group-hover:scale-110 group-hover:from-indigo-500 group-hover:to-cyan-400 group-hover:text-navy-950">
                    <Icon size={22} />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {t.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-2 font-mono text-xs text-cyan-300 transition-colors hover:border-cyan-400/50"
              >
                {tool}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
