"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X, ArrowUpRight, Layers, Code2 } from "lucide-react";
import Section from "@/components/ui/section";
import SectionHeading from "@/components/ui/section-heading";
import SpotlightCard from "@/components/ui/spotlight-card";
import Tilt from "@/components/ui/tilt";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { projects, type Project } from "@/data/cv";

export default function Projects() {
  const { locale, playClick, playHover } = useApp();
  const [filter, setFilter] = useState<string>("all");
  const [active, setActive] = useState<Project | null>(null);

  const cats = useMemo(() => {
    const set = new Map<string, string>();
    projects.forEach((p) => set.set(p.category.en, p.category[locale]));
    return [["all", ui.common.all[locale]] as [string, string], ...[...set.entries()]];
  }, [locale]);

  const shown = filter === "all" ? projects : projects.filter((p) => p.category.en === filter);

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow={ui.nav.projects[locale]}
        title={ui.sections.projects[locale]}
        sub={locale === "bn" ? "নির্বাচিত কাজ — বিস্তারিত দেখতে যেকোনো কার্ডে ক্লিক করুন" : "Selected engineering work — click any project to inspect details"}
      />

      {/* Spring sliding filter bar */}
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {cats.map(([key, label]) => {
          const isSelected = filter === key;
          return (
            <button
              key={key}
              onClick={() => {
                playClick();
                setFilter(key);
              }}
              onMouseEnter={playHover}
              className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                isSelected ? "text-white" : "border border-[var(--border)] bg-[var(--card)] text-[var(--fg-soft)] hover:text-[var(--fg)]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="projects-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-soft)] shadow-md shadow-[var(--glow)]"
                />
              )}
              {label}
            </button>
          );
        })}
      </div>

      {/* Cohesive architectural editorial cards — zero garish rainbow image blocks */}
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.38, delay: (i % 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0"
            >
              <Tilt className="h-full rounded-2xl" max={7} glare={false}>
                <SpotlightCard className="h-full">
                  <button
                    onClick={() => {
                      playClick();
                      setActive(p);
                    }}
                    onMouseEnter={playHover}
                    className="group relative flex h-full w-full flex-col p-6 text-left"
                  >
                    {/* Top editorial metadata strip */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-[var(--accent)]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="h-3 w-px bg-[var(--border-strong)]" />
                        <span className="rounded-md bg-[var(--accent-2)]/12 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-2)]">
                          {p.category[locale]}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-xs text-[var(--muted)]">{p.year}</span>
                        <span className="grid h-7 w-7 place-items-center rounded-lg border border-[var(--border)] text-[var(--fg-soft)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
                          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>

                    {/* Title & tagline */}
                    <h3 className="mt-5 text-xl font-bold tracking-tight transition-colors group-hover:text-[var(--accent)]">
                      {p.name}
                    </h3>
                    <div className="mt-0.5 text-sm font-medium text-[var(--fg)]/80">{p.tagline[locale]}</div>

                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--fg-soft)]">
                      {p.points[0][locale]}
                    </p>

                    {/* Stack pills */}
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                      {p.stack.slice(0, 4).map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg-elev)]/75 px-2 py-0.5 font-mono text-[11px] text-[var(--fg-soft)]"
                        >
                          {s}
                        </span>
                      ))}
                      {p.stack.length > 4 && (
                        <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-[var(--muted)]">
                          +{p.stack.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Kinetic bottom edge progress sweep on hover */}
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  </button>
                </SpotlightCard>
              </Tilt>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Interactive detail modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] grid place-items-center bg-black/65 p-4 backdrop-blur-md"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 18 }}
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88svh] w-[min(94vw,640px)] flex-col overflow-hidden rounded-3xl glass glow-ring"
            >
              {/* Architectural modal header */}
              <div className="relative shrink-0 border-b border-[var(--border)] bg-[var(--bg-surface)]/80 p-5 pr-16 sm:p-6 sm:pr-16">
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close"
                  className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] text-[var(--fg-soft)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <X size={18} />
                </button>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)]/12 px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                    <Code2 size={12} /> {active.category[locale]}
                  </span>
                  <span className="font-mono text-xs text-[var(--muted)]">{active.year}</span>
                </div>
                <div className="mt-3 font-display text-3xl font-extrabold tracking-tight">{active.name}</div>
                <div className="mt-1 text-sm font-medium text-[var(--fg-soft)]">{active.tagline[locale]}</div>
              </div>

              <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                <div className="mb-5 flex flex-wrap gap-2">
                  {active.stack.map((s) => (
                    <span
                      key={s}
                      className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elev)] px-2.5 py-1 font-mono text-xs text-[var(--fg-soft)]"
                    >
                      <Layers size={11} className="text-[var(--accent-2)]" /> {s}
                    </span>
                  ))}
                </div>
                <ul className="space-y-3">
                  {active.points.map((pt, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: j * 0.08 }}
                      className="flex gap-3 text-sm leading-relaxed text-[var(--fg-soft)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{pt[locale]}</span>
                    </motion.li>
                  ))}
                </ul>
                {active.link && (
                  <a
                    href={active.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-soft)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:scale-[1.03]"
                  >
                    <ExternalLink size={16} /> {ui.common.viewRepo[locale]}
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
