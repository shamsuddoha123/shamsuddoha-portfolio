"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Command, Volume2, VolumeX, Menu, X, Download, Sparkles, Cpu, Gauge } from "lucide-react";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { profile } from "@/data/cv";

const NAV = ["about", "skills", "projects", "github", "linkedin", "honors", "education", "contact"] as const;

function NavIconBtn({
  onClick,
  onHover,
  label,
  active = false,
  children,
}: {
  onClick: () => void;
  onHover: () => void;
  label: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      onMouseEnter={onHover}
      aria-label={label}
      title={label}
      className={`tap-target relative grid h-8 w-8 shrink-0 place-items-center rounded-xl transition sm:h-9 sm:w-9 ${
        active
          ? "bg-[var(--accent)]/12 text-[var(--accent)]"
          : "text-[var(--fg-soft)] hover:bg-[var(--accent)]/12 hover:text-[var(--accent)]"
      }`}
    >
      {children}
    </button>
  );
}

export default function Navbar() {
  const {
    theme,
    toggleTheme,
    locale,
    toggleLocale,
    mode,
    toggleMode,
    sound,
    toggleSound,
    setPaletteOpen,
    setChatOpen,
    playHover,
    playClick,
  } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scroll spy
  useEffect(() => {
    const ids = ["home", ...NAV];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const go = (id: string) => {
    playClick();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 w-full max-w-[100vw] px-2.5 transition-all duration-300 sm:px-4 ${
          scrolled ? "py-2" : "py-3 sm:py-4"
        }`}
      >
        <nav
          className={`mx-auto flex w-full max-w-6xl items-center justify-between gap-1.5 transition-all duration-300 sm:gap-3 ${
            scrolled ? "glass glow-ring rounded-2xl px-2.5 py-2 sm:px-4" : "px-1 py-1 sm:px-2"
          }`}
        >
          {/* brand mark */}
          <button
            onClick={() => go("home")}
            onMouseEnter={playHover}
            className="tap-target group flex shrink-0 items-center gap-2"
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl border border-[var(--border)] bg-[var(--card)] transition group-hover:border-[var(--accent)] sm:h-9 sm:w-9">
              <span className="gradient-text font-display text-xs font-extrabold sm:text-sm">{profile.initials}</span>
            </span>
            <span className="hidden font-display text-sm font-bold tracking-tight sm:block">
              Shamsuddoha<span className="text-[var(--accent)]">.</span>
            </span>
          </button>

          {/* desktop links */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((id) => (
              <button
                key={id}
                onClick={() => go(id)}
                onMouseEnter={playHover}
                className={`relative whitespace-nowrap rounded-xl px-2 py-1.5 text-xs font-medium transition xl:px-3 xl:text-sm ${
                  active === id ? "text-[var(--fg)]" : "text-[var(--fg-soft)] hover:text-[var(--fg)]"
                }`}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {ui.nav[id][locale]}
              </button>
            ))}
          </div>

          {/* controls — fits cleanly even on 320px phones */}
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
            <button
              onClick={() => {
                playClick();
                toggleLocale();
              }}
              onMouseEnter={playHover}
              aria-label="Toggle language"
              className="tap-target h-8 shrink-0 rounded-xl px-2 font-mono text-xs font-semibold text-[var(--fg-soft)] transition hover:bg-[var(--accent)]/12 hover:text-[var(--accent)] sm:h-9 sm:px-2.5"
            >
              {locale === "en" ? "বাং" : "EN"}
            </button>

            <NavIconBtn
              onClick={() => {
                playClick();
                toggleMode();
              }}
              onHover={playHover}
              active={mode === "os"}
              label={
                mode === "os"
                  ? `${ui.common.osMode[locale]} (${locale === "bn" ? "চালু" : "Active"})`
                  : `${ui.common.fastMode[locale]} (${locale === "bn" ? "চালু" : "Active"})`
              }
            >
              {mode === "os" ? <Cpu size={16} /> : <Gauge size={16} />}
            </NavIconBtn>

            <NavIconBtn
              onClick={toggleSound}
              onHover={playHover}
              active={sound}
              label={sound ? "Sound: On" : "Sound: Off"}
            >
              {sound ? (
                <>
                  <Volume2 size={16} />
                  <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                </>
              ) : (
                <VolumeX size={16} />
              )}
            </NavIconBtn>

            <NavIconBtn
              onClick={() => {
                playClick();
                toggleTheme();
              }}
              onHover={playHover}
              label="Theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.22 }}
                >
                  {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                </motion.span>
              </AnimatePresence>
            </NavIconBtn>

            <span className="hidden md:inline-flex">
              <NavIconBtn
                onClick={() => {
                  playClick();
                  setPaletteOpen(true);
                }}
                onHover={playHover}
                label="Command palette (Ctrl+K)"
              >
                <Command size={16} />
              </NavIconBtn>
            </span>

            <button
              onClick={() => {
                playClick();
                setChatOpen(true);
              }}
              onMouseEnter={playHover}
              className="btn-sheen tap-target ml-1 hidden items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-soft)] px-3 py-2 text-xs font-semibold text-white shadow-md shadow-[var(--glow)] transition hover:scale-105 md:flex xl:px-3.5"
            >
              <Sparkles size={14} /> <span className="hidden xl:inline">{ui.hero.cta3[locale]}</span>
              <span className="xl:hidden">AI</span>
            </button>

            {/* mobile menu button */}
            <button
              onClick={() => {
                playClick();
                setOpen((v) => !v);
              }}
              aria-label="Menu"
              className="tap-target grid h-8 w-8 shrink-0 place-items-center rounded-xl text-[var(--fg-soft)] transition hover:bg-[var(--accent)]/12 sm:h-9 sm:w-9 lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-[100dvh] w-[min(82vw,300px)] max-w-full overflow-y-auto glass p-6 pb-10 pt-20"
            >
              <div className="flex flex-col gap-1">
                {NAV.map((id) => (
                  <button
                    key={id}
                    onClick={() => go(id)}
                    className={`rounded-xl px-3.5 py-2.5 text-left text-base font-medium transition ${
                      active === id ? "bg-[var(--accent)]/15 text-[var(--accent)]" : "text-[var(--fg-soft)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {ui.nav[id][locale]}
                  </button>
                ))}
              </div>
              <a
                href={profile.resume}
                download
                className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2.5 text-sm font-medium"
              >
                <Download size={16} /> {ui.hero.cta2[locale]}
              </a>
              <button
                onClick={toggleSound}
                className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2.5 text-sm font-medium text-[var(--fg-soft)]"
              >
                {sound ? <Volume2 size={16} className="text-[var(--accent)]" /> : <VolumeX size={16} />}
                {sound
                  ? locale === "bn"
                    ? "সাউন্ড চালু"
                    : "Sound: On"
                  : locale === "bn"
                  ? "সাউন্ড বন্ধ"
                  : "Sound: Off"}
              </button>
              <button
                onClick={() => {
                  setChatOpen(true);
                  setOpen(false);
                }}
                className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-soft)] px-3 py-2.5 text-sm font-semibold text-white"
              >
                <Sparkles size={16} /> {ui.hero.cta3[locale]}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
