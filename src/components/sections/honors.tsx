"use client";
import { motion } from "framer-motion";
import { Trophy, Medal, Award, Star } from "lucide-react";
import Section from "@/components/ui/section";
import SectionHeading from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import SpotlightCard from "@/components/ui/spotlight-card";
import Tilt from "@/components/ui/tilt";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { honors, type Honor } from "@/data/cv";

const KIND: Record<
  Honor["kind"],
  { icon: React.ReactNode; badgeCls: string; iconCls: string; label: string }
> = {
  gold: {
    icon: <Trophy size={20} />,
    badgeCls: "border-amber-500/35 bg-amber-500/15 text-amber-600 dark:text-amber-400",
    iconCls: "bg-gradient-to-br from-amber-500 to-yellow-600 text-white shadow-amber-500/25",
    label: "1ST · CHAMPION",
  },
  silver: {
    icon: <Medal size={20} />,
    badgeCls: "border-slate-400/35 bg-slate-400/15 text-slate-600 dark:text-slate-300",
    iconCls: "bg-gradient-to-br from-slate-400 to-slate-600 text-white shadow-slate-500/25",
    label: "2ND · RUNNER-UP",
  },
  bronze: {
    icon: <Award size={20} />,
    badgeCls: "border-[var(--accent)]/35 bg-[var(--accent)]/12 text-[var(--accent)]",
    iconCls: "bg-gradient-to-br from-[var(--accent)] to-[var(--accent-3)] text-white shadow-[var(--glow)]",
    label: "3RD · BRONZE",
  },
  participant: {
    icon: <Star size={20} />,
    badgeCls: "border-[var(--accent-2)]/30 bg-[var(--accent-2)]/12 text-[var(--accent-2)]",
    iconCls: "bg-gradient-to-br from-[var(--accent-2)] to-teal-700 text-white shadow-[var(--glow-2)]",
    label: "FINALIST / TEAM",
  },
};

export default function Honors() {
  const { locale, playHover } = useApp();

  return (
    <Section id="honors">
      <SectionHeading
        eyebrow={ui.nav.honors[locale]}
        title={ui.sections.honors[locale]}
        sub={
          locale === "bn"
            ? "জাতীয় ও আন্তর্জাতিক রোবোটিক্স, হ্যাকাথন ও উদ্ভাবন প্রতিযোগিতায় অর্জন"
            : "National and international recognition across robotics, hackathons, and innovation"
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {honors.map((h, i) => {
          const k = KIND[h.kind];
          return (
            <Reveal key={h.title.en} i={i % 3}>
              <Tilt className="h-full rounded-2xl" max={8} glare={false}>
                <SpotlightCard className="h-full">
                  <motion.div
                    whileHover={{ y: -3 }}
                    whileTap={{ y: -3, scale: 0.985 }}
                    onMouseEnter={playHover}
                    data-touch
                    className="group relative flex h-full flex-col p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <motion.div
                        whileHover={{ rotate: -8, scale: 1.08 }}
                        whileTap={{ rotate: -8, scale: 1.08 }}
                        transition={{ type: "spring", stiffness: 360, damping: 18 }}
                        className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl shadow-lg ${k.iconCls}`}
                      >
                        {k.icon}
                      </motion.div>
                      <span className="font-mono text-xs font-medium text-[var(--muted)]">{h.year}</span>
                    </div>

                    <span className={`mt-4 inline-block w-fit rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider ${k.badgeCls}`}>
                      {k.label}
                    </span>

                    <h3 className="mt-3 text-base font-bold leading-snug transition-colors group-hover:text-[var(--accent)]">
                      {h.title[locale]}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--fg-soft)]">{h.place[locale]}</p>

                    {/* Subtle gold/accent bar for Champion */}
                    {h.kind === "gold" && (
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-80" />
                    )}
                  </motion.div>
                </SpotlightCard>
              </Tilt>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
