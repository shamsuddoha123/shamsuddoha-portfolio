"use client";
import { motion } from "framer-motion";
import { Mail, ArrowUp, Heart } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/brand-icons";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { profile } from "@/data/cv";
import { gmailComposeUrl } from "@/lib/links";

const NAV = ["about", "skills", "projects", "github", "honors", "education", "contact"] as const;

export default function Footer() {
  const { locale, playClick, playHover } = useApp();
  const year = new Date().getFullYear();
  const gmailHref = gmailComposeUrl(profile.email);

  const go = (id: string) => {
    playClick();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 mt-14 w-full overflow-x-clip border-t border-[var(--border)] bg-[var(--card)]/70 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* brand */}
          <div className="min-w-0">
            <button onClick={() => go("home")} className="font-display text-2xl font-extrabold tracking-tight">
              <span className="gradient-text">{profile.name[locale].split(" ").slice(-1)[0]}</span>
              <span className="text-[var(--accent)]">.</span>
            </button>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--fg-soft)]">
              {profile.roles[locale][0]} · {profile.location[locale]}
            </p>
            <div className="mt-5 flex gap-2.5">
              {[
                { href: profile.github, icon: <Github size={18} />, label: "GitHub" },
                { href: profile.linkedin, icon: <Linkedin size={18} />, label: "LinkedIn" },
                { href: gmailHref, icon: <Mail size={18} />, label: "Gmail" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  onMouseEnter={playHover}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]/70 text-[var(--fg-soft)] transition hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* nav */}
          <div>
            <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              {ui.palette.nav[locale]}
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 text-sm">
              {NAV.map((n) => (
                <li key={n}>
                  <button
                    onClick={() => go(n)}
                    onMouseEnter={playHover}
                    className="text-[var(--fg-soft)] transition hover:text-[var(--accent)]"
                  >
                    {ui.nav[n][locale]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div className="min-w-0">
            <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              {ui.nav.contact[locale]}
            </h4>
            <ul className="space-y-2 text-sm text-[var(--fg-soft)]">
              <li>
                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all transition hover:text-[var(--accent)] sm:break-normal"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="transition hover:text-[var(--accent-2)]">
                  {profile.phone}
                </a>
              </li>
              <li>{profile.location[locale]}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-6 sm:flex-row">
          <p className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
            © {year} {profile.name[locale]} · {ui.common.builtWith[locale]}
            <Heart size={12} className="text-[var(--accent)]" />
          </p>
          <motion.button
            onClick={() => go("home")}
            onMouseEnter={playHover}
            whileHover={{ y: -3 }}
            whileTap={{ y: -2, scale: 0.96 }}
            className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elev)]/70 px-4 py-2 text-xs font-medium text-[var(--fg-soft)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <ArrowUp size={14} /> {locale === "bn" ? "উপরে" : "Back to top"}
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
