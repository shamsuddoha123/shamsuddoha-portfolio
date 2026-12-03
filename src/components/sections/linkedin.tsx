"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Rocket, Award, BrainCircuit, CalendarDays, Briefcase, Code2, ChevronDown } from "lucide-react";
import { Linkedin } from "@/components/ui/brand-icons";
import Section from "@/components/ui/section";
import SectionHeading from "@/components/ui/section-heading";
import SpotlightCard from "@/components/ui/spotlight-card";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { profile } from "@/data/cv";
import { linkedinPosts, type LinkedInPost } from "@/data/linkedin";

const CAT: Record<LinkedInPost["category"], { icon: React.ReactNode; tone: "accent" | "teal"; en: string; bn: string }> = {
  project: { icon: <Rocket size={13} />, tone: "accent", en: "Projects", bn: "প্রজেক্ট" },
  achievement: { icon: <Award size={13} />, tone: "accent", en: "Achievements", bn: "অর্জন" },
  ml: { icon: <BrainCircuit size={13} />, tone: "teal", en: "AI / ML", bn: "এআই/এমএল" },
  event: { icon: <CalendarDays size={13} />, tone: "teal", en: "Events", bn: "ইভেন্ট" },
  internship: { icon: <Briefcase size={13} />, tone: "accent", en: "Milestones", bn: "মাইলস্টোন" },
  coding: { icon: <Code2 size={13} />, tone: "teal", en: "Coding", bn: "কোডিং" },
};

export default function LinkedInSection() {
  const { locale, playClick, playHover } = useApp();
  const [filter, setFilter] = useState<string>("all");
  const [expanded, setExpanded] = useState(false);

  const cats = useMemo(() => {
    const present = [...new Set(linkedinPosts.map((p) => p.category))];
    return [["all", ui.common.all[locale]] as [string, string], ...present.map((c) => [c, CAT[c][locale]] as [string, string])];
  }, [locale]);

  const filtered = filter === "all" ? linkedinPosts : linkedinPosts.filter((p) => p.category === filter);
  const shown = expanded || filter !== "all" ? filtered : filtered.slice(0, 6);

  return (
    <Section id="linkedin">
      <SectionHeading
        eyebrow={ui.nav.linkedin[locale]}
        title={ui.sections.linkedin[locale]}
        sub={locale === "bn" ? "লিংকডইন থেকে নির্বাচিত পোস্ট — ক্লিক করলে মূল পোস্টে যাবে" : "Curated highlights from LinkedIn — click any card to open the post"}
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
              className={`relative rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition sm:text-sm ${
                isSelected ? "text-white" : "border border-[var(--border)] bg-[var(--card)] text-[var(--fg-soft)] hover:text-[var(--fg)]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="linkedin-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[var(--accent-2)] to-[var(--accent)] shadow-md"
                />
              )}
              {label}
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((post, i) => {
            const c = CAT[post.category];
            const isAccent = c.tone === "accent";
            return (
              <motion.div
                key={post.url}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.32, delay: (i % 6) * 0.03 }}
                className="min-w-0"
              >
                <SpotlightCard className="h-full">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={playHover}
                    className="group flex h-full flex-col p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                          isAccent
                            ? "border-[var(--accent)]/25 bg-[var(--accent)]/10 text-[var(--accent)]"
                            : "border-[var(--accent-2)]/25 bg-[var(--accent-2)]/10 text-[var(--accent-2)]"
                        }`}
                      >
                        {c.icon} {c[locale]}
                      </span>
                      <Linkedin size={16} className="text-[var(--muted)] transition-colors group-hover:text-[var(--accent-2)]" />
                    </div>

                    <h3 className="mt-3.5 flex-1 text-base font-semibold leading-snug transition-colors group-hover:text-[var(--accent)]">
                      {post.title[locale]}
                    </h3>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg-elev)]/70 px-2 py-0.5 font-mono text-[11px] text-[var(--fg-soft)]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-2)] transition-transform group-hover:translate-x-1">
                      {ui.common.viewPost[locale]} <ArrowUpRight size={14} />
                    </span>
                  </a>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        {filter === "all" && filtered.length > 6 && (
          <button
            onClick={() => {
              playClick();
              setExpanded((v) => !v);
            }}
            onMouseEnter={playHover}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-5 py-2.5 text-sm font-semibold backdrop-blur-md transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {expanded ? ui.common.showLess[locale] : `${ui.common.showAll[locale]} (${filtered.length})`}
            <ChevronDown size={16} className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
          </button>
        )}
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={playHover}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-2)] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[var(--glow-2)] transition hover:scale-[1.03]"
        >
          <Linkedin size={16} /> {locale === "bn" ? "লিংকডইন প্রোফাইল" : "View LinkedIn Profile"}
        </a>
      </div>
    </Section>
  );
}
