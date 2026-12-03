"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, Sparkles, MapPin, Terminal } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/brand-icons";
import Tilt from "@/components/ui/tilt";
import Magnetic from "@/components/ui/magnetic";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { profile } from "@/data/cv";
import { gmailComposeUrl } from "@/lib/links";

function Typing({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let to: ReturnType<typeof setTimeout>;
    if (!del && txt === word) {
      to = setTimeout(() => setDel(true), 1500);
    } else if (del && txt === "") {
      to = setTimeout(() => {
        setDel(false);
        setI((v) => v + 1);
      }, 120);
    } else {
      to = setTimeout(
        () => {
          setTxt((t) => (del ? t.slice(0, -1) : word.slice(0, t.length + 1)));
        },
        del ? 40 : 75
      );
    }
    return () => clearTimeout(to);
  }, [txt, del, i, words]);

  return (
    <span className="gradient-text inline-flex items-center">
      {txt}
      <span className="caret ml-1 inline-block h-[1.05em] w-[3px] rounded-full bg-[var(--accent)]" />
    </span>
  );
}

export default function Hero() {
  const { locale, playClick, setChatOpen, playHover, reducedMotion } = useApp();
  const gmailHref = gmailComposeUrl(profile.email);
  const nameWords = profile.name[locale].split(" ");

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-x-clip px-4 pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 sm:gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* LEFT COLUMN — Kinetic Editorial Intro */}
        <div className="order-2 min-w-0 w-full text-center lg:order-1 lg:text-left">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-start"
          >
            <span className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-[11px] font-medium text-[var(--fg-soft)] shadow-sm backdrop-blur-md sm:px-4 sm:text-sm">
              <MapPin size={14} className="text-[var(--accent)]" />
              <span>{profile.location[locale]}</span>
              <span className="h-3 w-px bg-[var(--border-strong)]" />
              <span className="flex items-center gap-1.5 text-[var(--accent-2)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-2)] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-2)]" />
                </span>
                {locale === "bn" ? "কাজের জন্য উন্মুক্ত" : "Available for work"}
              </span>
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 font-mono text-sm uppercase tracking-[0.22em] text-[var(--muted)]"
          >
            {ui.hero.greeting[locale]}
          </motion.p>

          {/* Masked staggered hero headline */}
          <h1 className="mt-2 flex flex-wrap justify-center gap-x-2.5 text-[2.15rem] font-extrabold leading-[1.08] tracking-tight sm:gap-x-3 sm:text-5xl md:text-6xl lg:justify-start lg:text-[4rem]">
            {nameWords.map((word, idx) => (
              <span key={idx} className="overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.14 + idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 360, damping: 18, delay: 0.45 }}
              className="text-[var(--accent)]"
            >
              .
            </motion.span>
          </h1>

          {/* Kinetic Role Typing */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-4 flex min-h-[2.25rem] items-center justify-center gap-2 text-lg font-semibold sm:min-h-[2.5rem] sm:gap-2.5 sm:text-2xl md:text-3xl lg:justify-start"
          >
            <Terminal size={22} className="shrink-0 text-[var(--accent-2)]" />
            <Typing words={profile.roles[locale]} />
          </motion.div>

          {/* Summary */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--fg-soft)] sm:text-base lg:mx-0"
          >
            {locale === "bn"
              ? profile.summary.bn.split("। ").slice(0, 2).join("। ") + "।"
              : profile.summary.en.split(". ").slice(0, 2).join(". ") + "."}
          </motion.p>

          {/* Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:gap-3 lg:justify-start"
          >
            <Magnetic>
              <button
                onClick={() => {
                  playClick();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                onMouseEnter={playHover}
                className="btn-sheen group flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-soft)] px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:scale-[1.03] sm:px-6 sm:py-3.5 sm:text-sm"
              >
                {ui.hero.cta1[locale]}
                <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
              </button>
            </Magnetic>

            <Magnetic>
              <a
                href={profile.resume}
                download
                onMouseEnter={playHover}
                className="group flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-xs font-semibold backdrop-blur-md transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:px-5 sm:py-3.5 sm:text-sm"
              >
                <Download size={16} className="transition-transform group-hover:-translate-y-0.5" />
                {ui.hero.cta2[locale]}
              </a>
            </Magnetic>

            <Magnetic>
              <button
                onClick={() => {
                  playClick();
                  setChatOpen(true);
                }}
                onMouseEnter={playHover}
                className="group flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-xs font-semibold backdrop-blur-md transition hover:border-[var(--accent-2)] hover:text-[var(--accent-2)] sm:px-5 sm:py-3.5 sm:text-sm"
              >
                <Sparkles size={16} className="text-[var(--accent-2)] transition-transform duration-300 group-hover:rotate-12" />
                {ui.hero.cta3[locale]}
              </button>
            </Magnetic>
          </motion.div>

          {/* Social dock (Gmail opens web Gmail compose directly!) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.56 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-7 sm:gap-3 lg:justify-start"
          >
            {[
              { href: profile.github, icon: <Github size={19} />, label: "GitHub" },
              { href: profile.linkedin, icon: <Linkedin size={19} />, label: "LinkedIn" },
              { href: gmailHref, icon: <Mail size={19} />, label: "Gmail" },
            ].map((s) => (
              <Magnetic key={s.label} strength={0.32}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  onMouseEnter={playHover}
                  className="group flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs font-medium text-[var(--fg-soft)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--fg)] hover:shadow-md"
                >
                  <span className="transition-colors group-hover:text-[var(--accent)]">{s.icon}</span>
                  <span>{s.label}</span>
                </a>
              </Magnetic>
            ))}
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Animated Hero Portrait Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.86, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 relative mx-auto my-3 flex w-full min-w-0 max-w-[252px] items-center justify-center sm:max-w-[310px] md:max-w-[350px] lg:order-2 lg:my-0 lg:max-w-[390px]"
        >
          {/* Ambient back halo */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-3 rounded-full opacity-55 blur-2xl transition-opacity sm:-inset-5"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, var(--glow), transparent 60%), radial-gradient(circle at 75% 75%, var(--glow-2), transparent 60%)",
            }}
          />

          {/* Outer counter-rotating architectural orbital rings */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-3 rounded-full border border-dashed border-[var(--accent)]/35 animate-spin-slow sm:-inset-5"
          >
            <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)] sm:h-3 sm:w-3" />
          </div>

          <div
            aria-hidden
            className="pointer-events-none absolute -inset-1.5 rounded-full border border-[var(--accent-2)]/30 animate-spin-reverse-slow sm:-inset-2.5"
          >
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--accent-2)] shadow-[0_0_10px_var(--accent-2)] sm:-bottom-1.5 sm:h-2.5 sm:w-2.5" />
          </div>

          {/* Floating interactive 3D-tilting portrait card */}
          <motion.div
            animate={reducedMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full"
          >
            <Tilt max={12} className="group rounded-[1.75rem] sm:rounded-[2rem]">
              <div className="relative rounded-[1.75rem] glass p-2 glow-ring sm:rounded-[2rem] sm:p-3">
                {/* Animated corner viewfinder reticles */}
                <span className="pointer-events-none absolute -left-1.5 -top-1.5 h-5 w-5 rounded-tl-xl border-l-2 border-t-2 border-[var(--accent)] transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
                <span className="pointer-events-none absolute -right-1.5 -top-1.5 h-5 w-5 rounded-tr-xl border-r-2 border-t-2 border-[var(--accent-2)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-5 w-5 rounded-bl-xl border-b-2 border-l-2 border-[var(--accent-2)] transition-transform duration-300 group-hover:-translate-x-1 group-hover:translate-y-1" />
                <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-5 w-5 rounded-br-xl border-b-2 border-r-2 border-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />

                {/* Studio portrait */}
                <div className="relative aspect-square overflow-hidden rounded-[1.3rem] bg-[#0f172a] sm:rounded-[1.5rem]">
                  <Image
                    src={profile.photo}
                    alt={profile.name.en}
                    fill
                    sizes="(max-width: 640px) 260px, 420px"
                    priority
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  {/* Subtle bottom cinematic gradient */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                  {/* Nameplate inside frame — full visible text on even 320px screens */}
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-black/55 px-2.5 py-1.5 text-white backdrop-blur-md sm:bottom-3.5 sm:left-3.5 sm:right-3.5 sm:px-3.5 sm:py-2">
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold leading-snug sm:text-sm">{profile.name[locale]}</div>
                      <div className="font-mono text-[9.5px] leading-snug text-white/85 sm:text-[11px]">
                        Full Stack · Flutter · AI
                      </div>
                    </div>
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399] sm:h-2.5 sm:w-2.5" />
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue — only shown on tall desktop viewports so it never overlaps on short laptops */}
      <motion.button
        onClick={() => {
          playClick();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-[var(--muted)] transition hover:text-[var(--accent)] lg:[@media(min-height:740px)]:flex"
      >
        <span className="font-mono uppercase tracking-[0.2em]">{ui.hero.scroll[locale]}</span>
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}>
          <div className="flex h-8 w-5 justify-center rounded-full border border-[var(--border-strong)] p-1">
            <div className="h-2 w-1 rounded-full bg-[var(--accent)]" />
          </div>
        </motion.div>
      </motion.button>
    </section>
  );
}
