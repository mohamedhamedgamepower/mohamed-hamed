"use client";

import {
  BarChart3,
  LayoutDashboard,
  Gauge,
  FileSpreadsheet,
  Database,
  Network,
  Bot,
  Globe2,
  Sparkles,
  Wand2
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { content } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const icons = [
  BarChart3,
  LayoutDashboard,
  Gauge,
  FileSpreadsheet,
  Database,
  Network,
  Bot,
  Globe2,
  Sparkles,
  Wand2
];

export default function Services() {
  const { lang } = useLang();
  const t = content[lang].servicesSection;

  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={item.title} delay={(i % 3) * 0.08}>
                <div className="group glass h-full rounded-2xl p-7 transition-all hover:-translate-y-1 hover:glow-indigo">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-400/20 text-cyan-300 transition-colors group-hover:from-indigo-500 group-hover:to-cyan-400 group-hover:text-navy-950">
                    <Icon size={22} />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
