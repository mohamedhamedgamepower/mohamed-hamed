"use client";

import { useState } from "react";
import { Mail, MessageCircle, Linkedin, Github, Send, Check } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { content, contactInfo } from "@/lib/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Contact() {
  const { lang } = useLang();
  const t = content[lang].contactSection;
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  const details = [
    { icon: Mail, label: t.details.email, value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: MessageCircle, label: t.details.whatsapp, value: contactInfo.whatsapp, href: contactInfo.whatsappLink },
    { icon: Linkedin, label: t.details.linkedin, value: "linkedin.com/in/mohamedhamed", href: contactInfo.linkedin },
    { icon: Github, label: t.details.github, value: "github.com/mohamedhamed", href: contactInfo.github }
  ];

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <p className="-mt-8 mb-14 text-center text-slate-400">{t.subtitle}</p>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr,1.1fr]">
          <Reveal className="space-y-4">
            {details.map((d) => (
              <a
                key={d.label}
                href={d.href}
                target={d.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl glass p-5 transition-all hover:-translate-y-0.5 hover:glow-indigo"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-400/20 text-cyan-300">
                  <d.icon size={19} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">{d.label}</p>
                  <p className="text-sm font-medium text-slate-200">{d.value}</p>
                </div>
              </a>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="glass-strong space-y-4 rounded-2xl p-8">
              <input
                required
                type="text"
                placeholder={t.form.name}
                className="w-full rounded-xl border border-slate-500/25 bg-navy-800/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60"
              />
              <input
                required
                type="email"
                placeholder={t.form.email}
                className="w-full rounded-xl border border-slate-500/25 bg-navy-800/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60"
              />
              <textarea
                required
                rows={4}
                placeholder={t.form.message}
                className="w-full resize-none rounded-xl border border-slate-500/25 bg-navy-800/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-navy-950 transition-transform hover:scale-[1.02]"
              >
                {sent ? <Check size={16} /> : <Send size={16} />}
                {sent ? "✓" : t.form.send}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
