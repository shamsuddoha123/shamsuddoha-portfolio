"use client";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Briefcase, GraduationCap, Smartphone, Globe, BrainCircuit, ArrowUpRight } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/brand-icons";
import Section from "@/components/ui/section";
import SectionHeading from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import SpotlightCard from "@/components/ui/spotlight-card";
import Counter from "@/components/ui/counter";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { profile, stats, education } from "@/data/cv";
import { gmailComposeUrl } from "@/lib/links";

export default function About() {
  const { locale, playHover } = useApp();
  const gmailHref = gmailComposeUrl(profile.email);

  const pillars = [
    {
      icon: <Smartphone size={18} />,
      title: locale === "bn" ? "ফ্লাটার মোবাইল অ্যাপ" : "Cross-Platform Mobile",
      desc:
        locale === "bn"
          ? "ক্লিন আর্কিটেকচার, রিয়েল-টাইম চ্যাট, পেমেন্ট ও স্মুথ UX"
          : "Clean-architecture Flutter apps with real-time chat, payments & smooth UX.",
    },
    {
      icon: <Globe size={18} />,
      title: locale === "bn" ? "ফুল-স্ট্যাক ওয়েব সিস্টেম" : "Full-Stack Platforms",
      desc:
        locale === "bn"
          ? "Next.js, NestJS, Node.js, PostgreSQL ও ক্লাউড ডিপ্লয়মেন্ট"
          : "End-to-end web products using Next.js, Node/NestJS, PostgreSQL & cloud infra.",
    },
    {
      icon: <BrainCircuit size={18} />,
      title: locale === "bn" ? "এআই / এমএল ও ভিশন" : "Applied AI & Vision",
      desc:
        locale === "bn"
          ? "কম্পিউটার ভিশন, স্যাটেলাইট ডেটা ও পুনরুৎপাদনযোগ্য এমএল পাইপলাইন"
          : "Real-time OpenCV surveillance, 3D NASA data viz & reproducible ML studies.",
    },
  ];

  const facts: { icon: React.ReactNode; label: string; href?: string }[] = [
    { icon: <MapPin size={16} />, label: profile.location[locale] },
    { icon: <Mail size={16} />, label: profile.email, href: gmailHref },
    { icon: <Phone size={16} />, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    {
      icon: <GraduationCap size={16} />,
      label:
        locale === "bn"
          ? `সফটওয়্যার ইঞ্জিনিয়ারিং, NSTU · CGPA ${education.cgpa.toFixed(2)}`
          : `Software Engineering, NSTU · CGPA ${education.cgpa.toFixed(2)}`,
    },
    {
      icon: <Briefcase size={16} />,
      label: locale === "bn" ? "ফুল স্ট্যাক · ফ্লাটার · AI/ML" : "Full Stack · Flutter · AI/ML",
    },
  ];

  return (
    <Section id="about">
      <SectionHeading
        eyebrow={ui.nav.about[locale]}
        title={ui.sections.about[locale]}
        sub={
          locale === "bn"
            ? "ক্লিন আর্কিটেকচার, বাস্তব সমস্যার সমাধান এবং আনন্দদায়ক ইন্টারফেস তৈরি"
            : "Building reliable end-to-end software with clean architecture and tactile interfaces"
        }
      />

      {/* Asymmetric Bento Layout — no duplicate photo below */}
      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        {/* Bio + Interactive Pillars */}
        <Reveal dir="left">
          <SpotlightCard className="h-full p-6 sm:p-8">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              <span className="h-px w-6 bg-[var(--accent)]" />
              {locale === "bn" ? "পরিচিতি" : "Bio & Focus"}
            </div>
            <p className="text-base leading-relaxed text-[var(--fg-soft)] sm:text-lg">
              {profile.summary[locale]}
            </p>

            {/* 3 Animated Core Focus Pillars */}
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {pillars.map((p, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  whileTap={{ y: -3, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  onMouseEnter={playHover}
                  data-touch
                  className="group rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]/65 p-4 transition-colors hover:border-[var(--accent)]/50"
                >
                  <span className="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-[var(--accent)]/12 text-[var(--accent)] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[var(--accent)] group-hover:text-white">
                    {p.icon}
                  </span>
                  <h3 className="text-sm font-semibold">{p.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--fg-soft)]">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Quick Facts & Direct Socials */}
        <Reveal dir="right" i={1}>
          <SpotlightCard className="flex h-full flex-col p-6 sm:p-7">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-2)]">
                {ui.common.quickFacts[locale]}
              </h3>
              <span className="rounded-full bg-[var(--accent-2)]/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-2)]">
                IIT · NSTU
              </span>
            </div>

            <div className="space-y-2.5">
              {facts.map((f) => {
                const row = (
                  <div className="group flex min-w-0 items-center gap-3 rounded-xl border border-transparent px-2 py-2 text-sm text-[var(--fg-soft)] transition hover:border-[var(--border)] hover:bg-[var(--bg-elev)]/70">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] transition group-hover:bg-[var(--accent)] group-hover:text-white">
                      {f.icon}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{f.label}</span>
                    {f.href && (
                      <ArrowUpRight
                        size={14}
                        className="ml-auto shrink-0 text-[var(--muted)] opacity-0 transition group-hover:opacity-100 group-hover:text-[var(--accent)]"
                      />
                    )}
                  </div>
                );
                return f.href ? (
                  <a
                    key={f.label}
                    href={f.href}
                    target={f.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    onMouseEnter={playHover}
                    className="block"
                  >
                    {row}
                  </a>
                ) : (
                  <div key={f.label}>{row}</div>
                );
              })}
            </div>

            <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playHover}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]/70 px-3.5 py-2.5 text-xs font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github size={15} /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playHover}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]/70 px-3.5 py-2.5 text-xs font-semibold transition hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]"
              >
                <Linkedin size={15} /> LinkedIn
              </a>
              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playHover}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]/70 px-3.5 py-2.5 text-xs font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Mail size={15} /> Gmail
              </a>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>

      {/* Animated Stat Counters */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label.en} i={i} dir="scale">
            <SpotlightCard className="p-4 text-center sm:p-5">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="gradient-text font-display text-3xl font-extrabold sm:text-4xl md:text-5xl"
              >
                <Counter to={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
              </motion.div>
              <div className="mt-1.5 text-xs font-medium uppercase tracking-wider text-[var(--fg-soft)]">
                {s.label[locale]}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
