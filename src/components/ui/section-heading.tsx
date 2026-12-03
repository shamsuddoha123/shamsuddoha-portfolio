"use client";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";

export default function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mb-14 text-center">
      {eyebrow && (
        <Reveal>
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--accent)] backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal i={1}>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">{title}</h2>
      </Reveal>
      {sub && (
        <Reveal i={2}>
          <p className="mx-auto mt-3 max-w-2xl text-[var(--fg-soft)]">{sub}</p>
        </Reveal>
      )}
      <div className="mx-auto mt-6 flex items-center justify-center gap-2">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="h-[2px] w-16 origin-right rounded-full bg-gradient-to-l from-[var(--accent)] to-transparent"
        />
        <motion.span
          initial={{ scale: 0, rotate: -45 }}
          whileInView={{ scale: 1, rotate: 45 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="h-2 w-2 rounded-[2px] bg-[var(--accent-2)]"
        />
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="h-[2px] w-16 origin-left rounded-full bg-gradient-to-r from-[var(--accent-2)] to-transparent"
        />
      </div>
    </div>
  );
}
