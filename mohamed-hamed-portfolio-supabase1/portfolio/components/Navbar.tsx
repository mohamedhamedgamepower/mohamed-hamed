"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Languages } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { content } from "@/lib/content";

const sectionIds = ["about", "skills", "ai-web-dev", "services", "projects", "experience", "certifications", "contact"];

export default function Navbar() {
  const { lang, toggleLang } = useLang();
  const t = content[lang];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <div
          className={`flex w-full items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
            scrolled ? "glass-strong glow-indigo" : ""
          }`}
        >
          <a href="#home" className="font-display text-lg font-semibold text-white">
            MH<span className="text-cyan-400">.</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {sectionIds.map((id, i) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-sm text-slate-300 transition-colors hover:text-cyan-300"
              >
                {t.nav.links[i]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleLang}
              aria-label="Toggle language"
              className="flex items-center gap-1.5 rounded-full border border-slate-500/30 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Languages size={14} />
              {lang === "en" ? "AR" : "EN"}
            </button>
            <a
              href="#contact"
              className="hidden rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-5 py-2 text-sm font-semibold text-navy-950 transition-transform hover:scale-105 sm:inline-block"
            >
              {t.nav.cta}
            </a>
            <button
              className="text-slate-200 lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-6 mt-2 rounded-2xl glass-strong p-5 lg:hidden"
          >
            <nav className="flex flex-col gap-4">
              {sectionIds.map((id, i) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="text-sm text-slate-200 hover:text-cyan-300"
                >
                  {t.nav.links[i]}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
