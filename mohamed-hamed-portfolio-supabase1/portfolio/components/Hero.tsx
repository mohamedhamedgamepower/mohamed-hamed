"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, MessageCircle, FolderKanban, Mail, ChevronDown } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { content, contactInfo } from "@/lib/content";
import DataNetworkBackground from "./DataNetworkBackground";

function useTypingWords(words: readonly string[]) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (index >= words.length) setIndex(0);
  }, [index, words.length]);

  useEffect(() => {
    if (subIndex === words[index]?.length + 1 && !deleting) {
      const t = setTimeout(() => setDeleting(true), 1400);
      return () => clearTimeout(t);
    }
    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }
    const t = setTimeout(
      () => setSubIndex((prev) => prev + (deleting ? -1 : 1)),
      deleting ? 40 : 80
    );
    return () => clearTimeout(t);
  }, [subIndex, deleting, index, words]);

  return words[index]?.substring(0, subIndex) ?? "";
}

const bars = [42, 68, 55, 88, 63, 95, 74];

export default function Hero() {
  const { lang } = useLang();
  const t = content[lang].hero;
  const typed = useTypingWords(t.roleWords);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-32">
      <div className="absolute inset-0 grid-bg bg-grid-glow" />
      <DataNetworkBackground />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan-400/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 pb-20 lg:grid-cols-[1.1fr,0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center gap-4"
          >
            <div className="relative">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 p-[2px] glow-indigo animate-float-slow">
                <div className="flex h-full w-full items-center justify-center rounded-2xl bg-navy-900 font-display text-xl font-bold text-white">
                  MH
                </div>
              </div>
            </div>
            <span className="font-mono text-sm text-slate-400">{t.greeting}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            {t.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 h-9 font-display text-xl font-medium text-gradient sm:text-2xl"
          >
            {typed}
            <span className="animate-pulse-glow text-cyan-400">|</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-lg text-lg text-slate-300"
          >
            {t.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="/Mohamed-Hamed-CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-navy-950 transition-transform hover:scale-105"
            >
              <Download size={16} /> {t.buttons.cv}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan-400/50"
            >
              <Mail size={16} /> {t.buttons.contact}
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan-400/50"
            >
              <FolderKanban size={16} /> {t.buttons.projects}
            </a>
            <a
              href={contactInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-emerald-300 transition-transform hover:scale-105"
            >
              <MessageCircle size={16} /> {t.buttons.whatsapp}
            </a>
          </motion.div>
        </div>

        {/* Signature element: live mini analytics card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mx-auto w-full max-w-sm animate-float-slower"
        >
          <div className="glass-strong glow-cyan rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs text-slate-400">quarterly_revenue.pbix</span>
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse-glow" />
            </div>
            <div className="flex items-end gap-2 h-32">
              {bars.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.5 + i * 0.08, ease: "easeOut" }}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-500 to-cyan-400"
                />
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-slate-500/20 pt-4">
              <div>
                <p className="font-mono text-2xl font-bold text-white">98.4%</p>
                <p className="text-xs text-slate-400">Forecast accuracy</p>
              </div>
              <div className="text-end">
                <p className="font-mono text-2xl font-bold text-cyan-300">+27%</p>
                <p className="text-xs text-slate-400">YoY growth</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -start-6 glass rounded-2xl px-4 py-3">
            <p className="font-mono text-xs text-slate-400">Query executed</p>
            <p className="font-mono text-sm text-cyan-300">SELECT insight FROM data;</p>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label={t.scroll}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400"
      >
        <ChevronDown size={26} />
      </motion.a>
    </section>
  );
}
