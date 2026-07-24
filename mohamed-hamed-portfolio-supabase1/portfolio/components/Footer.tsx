"use client";

import { Mail, MessageCircle, Linkedin, Github } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { content, contactInfo } from "@/lib/content";

const sectionIds = ["about", "skills", "ai-web-dev", "services", "projects", "experience", "certifications", "contact"];

export default function Footer() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <footer className="relative border-t border-slate-500/10 pb-8 pt-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold text-white">
              MH<span className="text-cyan-400">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-slate-400">{t.footer.tagline}</p>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-500">
              {t.footer.quickLinks}
            </p>
            <ul className="space-y-2">
              {sectionIds.map((id, i) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-sm text-slate-400 hover:text-cyan-300">
                    {t.nav.links[i]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-500">
              {t.footer.social}
            </p>
            <div className="flex gap-3">
              {[
                { icon: Mail, href: `mailto:${contactInfo.email}` },
                { icon: MessageCircle, href: contactInfo.whatsappLink },
                { icon: Linkedin, href: contactInfo.linkedin },
                { icon: Github, href: contactInfo.github }
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full glass text-slate-300 transition-colors hover:text-cyan-300"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-500/10 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Mohamed Hamed. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
