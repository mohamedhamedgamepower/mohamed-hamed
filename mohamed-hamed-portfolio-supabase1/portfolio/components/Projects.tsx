"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  Sparkles,
  BarChart3,
  FileSpreadsheet,
  Database,
  Star,
  ShoppingBag,
  UserRound,
  LineChart,
  FolderOpen,
  AlertTriangle,
  RotateCw
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { content } from "@/lib/content";
import { supabase } from "@/lib/supabase";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

// Shape of a row in the Supabase "projects" table.
type ProjectRow = {
  id: string;
  created_at: string;
  title: string;
  description: string | null;
  image_url: string | null;
  technologies: string[] | string | null;
  github_url: string | null;
  demo_url: string | null;
  featured: boolean | null;
  category: string | null;
};

function normalizeTechnologies(technologies: ProjectRow["technologies"]): string[] {
  if (!technologies) return [];
  if (Array.isArray(technologies)) return technologies;
  return technologies
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

function categoryIcon(category: string | null) {
  const key = (category ?? "").toLowerCase();
  if (key.includes("power bi")) return BarChart3;
  if (key.includes("excel")) return FileSpreadsheet;
  if (key.includes("sql")) return Database;
  if (key.includes("analytic") || key.includes("python") || key.includes("data")) return LineChart;
  if (key.includes("commerce") || key.includes("web") || key.includes("shop")) return ShoppingBag;
  if (key.includes("portfolio")) return UserRound;
  return Sparkles;
}

function ProjectLinks({
  p,
  buttons
}: {
  p: ProjectRow;
  buttons: { view: string; github: string; demo: string };
}) {
  const viewHref = p.demo_url ?? p.github_url ?? "#";
  const githubHref = p.github_url ?? "#";
  const demoHref = p.demo_url ?? p.github_url ?? "#";
  const isExternal = (href: string) => href.startsWith("http");

  return (
    <div className="mt-auto flex flex-wrap gap-2 border-t border-slate-500/15 pt-4">
      <a
        href={viewHref}
        target={isExternal(viewHref) ? "_blank" : undefined}
        rel={isExternal(viewHref) ? "noopener noreferrer" : undefined}
        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-1.5 text-xs font-semibold text-navy-950 transition-transform hover:scale-105"
      >
        {buttons.view}
      </a>
      <a
        href={githubHref}
        target={isExternal(githubHref) ? "_blank" : undefined}
        rel={isExternal(githubHref) ? "noopener noreferrer" : undefined}
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-500/30 px-4 py-1.5 text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
      >
        <Github size={13} /> {buttons.github}
      </a>
      <a
        href={demoHref}
        target={isExternal(demoHref) ? "_blank" : undefined}
        rel={isExternal(demoHref) ? "noopener noreferrer" : undefined}
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-500/30 px-4 py-1.5 text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
      >
        <ExternalLink size={13} /> {buttons.demo}
      </a>
    </div>
  );
}

function ThumbnailBlock({ p, size }: { p: ProjectRow; size: "sm" | "lg" }) {
  const Icon = categoryIcon(p.category);
  const height = size === "lg" ? "h-56" : "h-40";
  const iconSize = size === "lg" ? 64 : 40;

  if (p.image_url) {
    return (
      <div className={`relative ${height} overflow-hidden`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.image_url}
          alt={p.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />
        {p.category && (
          <span className="absolute top-3 start-3 rounded-full bg-navy-950/60 px-3 py-1 font-mono text-[11px] text-cyan-300">
            {p.category}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative flex ${height} items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-500/25 via-violet-500/20 to-cyan-400/20`}
    >
      {size === "lg" && <div className="absolute inset-0 grid-bg opacity-30" />}
      <Icon className="relative text-cyan-300/60 transition-transform duration-500 group-hover:scale-110" size={iconSize} />
      {p.category && (
        <span className="absolute top-3 start-3 rounded-full bg-navy-950/60 px-3 py-1 font-mono text-[11px] text-cyan-300">
          {p.category}
        </span>
      )}
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl glass">
      <div className="h-40 animate-pulse bg-navy-700/40" />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="h-4 w-2/3 animate-pulse rounded bg-navy-700/50" />
        <div className="h-3 w-full animate-pulse rounded bg-navy-700/40" />
        <div className="h-3 w-5/6 animate-pulse rounded bg-navy-700/40" />
        <div className="mt-2 flex gap-2">
          <div className="h-5 w-14 animate-pulse rounded bg-navy-700/40" />
          <div className="h-5 w-14 animate-pulse rounded bg-navy-700/40" />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const { lang } = useLang();
  const t = content[lang].projectsSection;

  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");
  const [active, setActive] = useState<string>(t.allFilter);

  const fetchProjects = useCallback(async () => {
    setStatus("loading");
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setProjects(data ?? []);
      setStatus("ready");
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Failed to fetch projects from Supabase:", err);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Reset the active filter back to "All" whenever the language changes,
  // since the "All" label itself is translated.
  useEffect(() => {
    setActive(t.allFilter);
  }, [t.allFilter]);

  const featuredItems = useMemo(() => projects.filter((p) => p.featured), [projects]);

  const filters = useMemo(() => {
    const categories = Array.from(new Set(projects.map((p) => p.category).filter(Boolean))) as string[];
    return [t.allFilter, ...categories];
  }, [projects, t.allFilter]);

  const filtered = useMemo(() => {
    if (active === t.allFilter) return projects;
    return projects.filter((p) => p.category === active);
  }, [active, projects, t.allFilter]);

  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />

        {status === "loading" && (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        )}

        {status === "error" && (
          <Reveal className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl glass p-10 text-center">
            <AlertTriangle className="text-amber-400" size={32} />
            <div>
              <h3 className="mb-1 font-display text-lg font-semibold text-white">{t.states.errorTitle}</h3>
              <p className="text-sm text-slate-400">{t.states.errorDesc}</p>
            </div>
            <button
              onClick={fetchProjects}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-5 py-2 text-sm font-semibold text-navy-950 transition-transform hover:scale-105"
            >
              <RotateCw size={14} /> {t.states.retry}
            </button>
          </Reveal>
        )}

        {status === "ready" && projects.length === 0 && (
          <Reveal className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl glass p-10 text-center">
            <FolderOpen className="text-cyan-300" size={32} />
            <h3 className="font-display text-lg font-semibold text-white">{t.states.emptyTitle}</h3>
            <p className="text-sm text-slate-400">{t.states.emptyDesc}</p>
          </Reveal>
        )}

        {status === "ready" && projects.length > 0 && (
          <>
            {/* Featured Projects showcase */}
            {featuredItems.length > 0 && (
              <div className="mb-16">
                <Reveal>
                  <p className="mb-6 font-mono text-xs uppercase tracking-widest text-cyan-300">
                    {t.featuredEyebrow}
                  </p>
                </Reveal>
                <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
                  {featuredItems.map((p, i) => {
                    const technologies = normalizeTechnologies(p.technologies);
                    return (
                      <Reveal key={p.id} delay={i * 0.1}>
                        <motion.div
                          whileHover={{ y: -6 }}
                          className="group relative flex h-full flex-col overflow-hidden rounded-3xl glass-strong ring-1 ring-cyan-400/30 transition-shadow hover:glow-cyan"
                        >
                          <span className="absolute top-4 end-4 z-10 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-3 py-1 font-mono text-[11px] font-semibold text-navy-950">
                            <Star size={12} className="fill-navy-950" /> {t.buttons.featured}
                          </span>
                          <ThumbnailBlock p={p} size="lg" />
                          <div className="flex flex-1 flex-col p-7">
                            <h3 className="mb-2 font-display text-2xl font-semibold text-white">{p.title}</h3>
                            {p.description && (
                              <p className="mb-5 text-sm leading-relaxed text-slate-400">{p.description}</p>
                            )}
                            {technologies.length > 0 && (
                              <div className="mb-6 flex flex-wrap gap-2">
                                {technologies.map((tool) => (
                                  <span
                                    key={tool}
                                    className="rounded-md bg-navy-700/60 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                                  >
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            )}
                            <ProjectLinks p={p} buttons={t.buttons} />
                          </div>
                        </motion.div>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            )}

            {filters.length > 1 && (
              <Reveal className="mb-10 flex flex-wrap justify-center gap-3">
                {filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setActive(f)}
                    className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                      active === f
                        ? "bg-gradient-to-r from-indigo-500 to-cyan-400 text-navy-950"
                        : "glass text-slate-300 hover:text-white"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </Reveal>
            )}

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((p) => {
                  const technologies = normalizeTechnologies(p.technologies);
                  return (
                    <motion.div
                      key={p.id}
                      layout
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.35 }}
                      className={`group relative flex flex-col overflow-hidden rounded-2xl glass transition-all hover:-translate-y-1 hover:glow-cyan ${
                        p.featured ? "ring-1 ring-cyan-400/40" : ""
                      }`}
                    >
                      {p.featured && (
                        <span className="absolute top-3 end-3 z-10 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-2.5 py-1 font-mono text-[10px] font-semibold text-navy-950">
                          <Star size={11} className="fill-navy-950" /> {t.buttons.featured}
                        </span>
                      )}
                      <ThumbnailBlock p={p} size="sm" />
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="mb-2 font-display text-lg font-semibold text-white">{p.title}</h3>
                        {p.description && (
                          <p className="mb-4 text-sm leading-relaxed text-slate-400">{p.description}</p>
                        )}
                        {technologies.length > 0 && (
                          <div className="mb-6 flex flex-wrap gap-2">
                            {technologies.map((tool) => (
                              <span
                                key={tool}
                                className="rounded-md bg-navy-700/60 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        )}
                        <ProjectLinks p={p} buttons={t.buttons} />
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
