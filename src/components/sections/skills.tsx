"use client";
import { motion } from "framer-motion";
import { Code2, Layers, BrainCircuit, Database, Wrench } from "lucide-react";
import Section from "@/components/ui/section";
import SectionHeading from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import SpotlightCard from "@/components/ui/spotlight-card";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { skills } from "@/data/cv";

const ICONS: Record<string, React.ReactNode> = {
  Code2: <Code2 size={20} />,
  Layers: <Layers size={20} />,
  BrainCircuit: <BrainCircuit size={20} />,
  Database: <Database size={20} />,
  Wrench: <Wrench size={20} />,
};

export default function Skills() {
  const { locale, playHover } = useApp();
  const all = skills.flatMap((s) => s.items);
  const half = Math.ceil(all.length / 2);
  const rowA = all.slice(0, half);
  const rowB = all.slice(half);

  return (
    <Section id="skills">
      <SectionHeading
        eyebrow={ui.nav.skills[locale]}
        title={ui.sections.skills[locale]}
        sub={locale === "bn" ? "যেসব প্রযুক্তি দিয়ে আমি প্রোডাক্ট তৈরি করি" : "The technologies and systems I engineer products with"}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, gi) => (
          <Reveal key={group.title.en} i={gi} className={gi === 4 ? "sm:col-span-2 lg:col-span-2" : ""}>
            <SpotlightCard className="group h-full p-6 transition-transform duration-300 hover:-translate-y-1.5">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.span
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    whileTap={{ rotate: 12, scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 360, damping: 18 }}
                    className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/10 text-[var(--accent)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-white"
                  >
                    {ICONS[group.icon]}
                  </motion.span>
                  <h3 className="text-base font-bold">{group.title[locale]}</h3>
                </div>
                <span className="font-mono text-xs text-[var(--muted)]">0{gi + 1}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item, idx) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.025 }}
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ y: -3, scale: 1.05 }}
                    onMouseEnter={playHover}
                    data-touch
                    className="inline-flex cursor-default items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elev)]/75 px-2.5 py-1.5 text-xs font-medium text-[var(--fg-soft)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]/10 hover:text-[var(--fg)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]" />
                    {item}
                  </motion.span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      {/* Dual counter-scrolling kinetic marquees */}
      <div className="mt-14 w-full max-w-full space-y-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track gap-3 py-1">
          {[...rowA, ...rowA, ...rowA].map((item, i) => (
            <span
              key={`a-${i}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--fg-soft)] backdrop-blur-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {item}
            </span>
          ))}
        </div>

        <div className="marquee-track-reverse gap-3 py-1">
          {[...rowB, ...rowB, ...rowB].map((item, i) => (
            <span
              key={`b-${i}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--fg-soft)] backdrop-blur-sm transition hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
