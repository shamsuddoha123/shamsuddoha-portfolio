"use client";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award } from "lucide-react";
import Section from "@/components/ui/section";
import SectionHeading from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import SpotlightCard from "@/components/ui/spotlight-card";
import Counter from "@/components/ui/counter";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { education, languagesSpoken } from "@/data/cv";

export default function Education() {
  const { locale, playHover } = useApp();
  const cgpaRatio = Math.min(1, education.cgpa / education.cgpaScale);
  const radius = 42;
  const circumference = 2 * Math.PI * radius;

  return (
    <Section id="education">
      <SectionHeading
        eyebrow={ui.nav.education[locale]}
        title={ui.sections.education[locale]}
        sub={
          locale === "bn"
            ? "একাডেমিক ভিত্তি, সিজিপিএ এবং মূল কম্পিউটার সায়েন্স কোর্সওয়ার্ক"
            : "Academic foundation, standing, and core software engineering coursework"
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        {/* Main Degree + Animated CGPA 3.84 Ring */}
        <Reveal dir="left">
          <SpotlightCard className="p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-soft)] text-white shadow-lg shadow-[var(--glow)]">
                  <GraduationCap size={26} />
                </span>
                <div>
                  <span className="inline-block rounded-full border border-[var(--accent-2)]/25 bg-[var(--accent-2)]/10 px-3 py-0.5 font-mono text-xs font-semibold text-[var(--accent-2)]">
                    {education.period[locale]}
                  </span>
                  <h3 className="mt-2 text-xl font-bold leading-snug">{education.degree[locale]}</h3>
                  <p className="mt-0.5 text-sm font-medium text-[var(--fg-soft)]">{education.school[locale]}</p>
                  <p className="text-xs text-[var(--muted)]">{education.place[locale]}</p>
                </div>
              </div>

              {/* Animated Radial CGPA 3.84 / 4.00 Showcase */}
              <div className="flex w-full shrink-0 items-center justify-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)]/80 px-4 py-3 sm:w-auto sm:justify-start sm:self-center">
                <div className="relative grid h-24 w-24 place-items-center">
                  <svg className="-rotate-90 h-24 w-24" viewBox="0 0 100 100" aria-hidden>
                    <defs>
                      <linearGradient id="cgpa-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="var(--accent)" />
                        <stop offset="100%" stopColor="var(--accent-2)" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke="var(--border)"
                      strokeWidth="7"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke="url(#cgpa-grad)"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset: circumference * (1 - cgpaRatio) }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="gradient-text font-display text-2xl font-extrabold leading-none">
                      <Counter to={education.cgpa} decimals={2} />
                    </span>
                    <span className="mt-0.5 font-mono text-[10px] text-[var(--muted)]">
                      / {education.cgpaScale.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="pr-1">
                  <div className="flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    <Award size={12} /> CGPA
                  </div>
                  <div className="mt-0.5 text-sm font-bold">
                    {education.cgpa.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-[var(--muted)]">
                    {locale === "bn" ? "বর্তমান ফলাফল" : "Academic Standing"}
                  </div>
                </div>
              </div>
            </div>

            {/* Coursework chips */}
            <div className="mt-7 border-t border-[var(--border)] pt-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--fg-soft)]">
                <BookOpen size={14} className="text-[var(--accent)]" /> {ui.common.coursework[locale]}
              </div>
              <div className="flex flex-wrap gap-2">
                {education.coursework.map((c, idx) => (
                  <motion.span
                    key={c}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.025 }}
                    whileHover={{ y: -2, scale: 1.04 }}
                    whileTap={{ y: -2, scale: 1.05 }}
                    onMouseEnter={playHover}
                    data-touch
                    className="cursor-default rounded-lg border border-[var(--border)] bg-[var(--bg-elev)]/75 px-3 py-1.5 text-xs font-medium text-[var(--fg-soft)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)]/10 hover:text-[var(--fg)]"
                  >
                    {c}
                  </motion.span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Languages Spoken */}
        <Reveal dir="right" i={1}>
          <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-2)]">
                {ui.common.languages[locale]}
              </h3>
              <p className="mt-1 text-sm text-[var(--fg-soft)]">
                {locale === "bn" ? "পেশাদার ও দৈনন্দিন যোগাযোগ" : "Communication & collaboration"}
              </p>

              <div className="mt-6 space-y-6">
                {languagesSpoken.map((l, idx) => (
                  <div key={l.name.en}>
                    <div className="mb-2 flex items-baseline justify-between">
                      <span className="text-base font-semibold">{l.name[locale]}</span>
                      <span className="font-mono text-xs text-[var(--accent)]">{l.level[locale]}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-[var(--border)]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full"
                        style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]/70 p-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
                {locale === "bn" ? "প্রতিষ্ঠান" : "INSTITUTION"}
              </div>
              <div className="mt-1 text-sm font-semibold">IIT, Noakhali Science & Technology University</div>
              <div className="mt-1 font-mono text-xs text-[var(--accent-2)]">
                CGPA {education.cgpa.toFixed(2)} / {education.cgpaScale.toFixed(2)}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}
