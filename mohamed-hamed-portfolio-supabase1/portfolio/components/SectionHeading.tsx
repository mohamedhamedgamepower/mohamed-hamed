"use client";

import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  align = "center"
}: {
  eyebrow: string;
  title: string;
  align?: "center" | "start";
}) {
  return (
    <Reveal className={`mb-14 flex flex-col ${align === "center" ? "items-center text-center" : "items-start text-start"}`}>
      <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 font-mono text-xs tracking-widest text-cyan-300">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse-glow" />
        {eyebrow}
      </span>
      <h2 className="max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
        {title}
      </h2>
    </Reveal>
  );
}
