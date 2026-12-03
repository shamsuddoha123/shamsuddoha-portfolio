"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { profile } from "@/data/cv";

export default function BootScreen() {
  const { booted, setBooted, locale, reducedMotion, playClick } = useApp();
  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    playClick();
    setBooted(true);
  };

  useEffect(() => {
    document.body.style.overflow = booted ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [booted]);

  useEffect(() => {
    if (sessionStorage.getItem("ms-booted") === "1") {
      doneRef.current = true;
      setBooted(true);
      return;
    }
    if (reducedMotion) {
      sessionStorage.setItem("ms-booted", "1");
      finish();
      return;
    }
    const bootLines = ui.boot.lines[locale];
    let i = 0;
    const li = setInterval(() => {
      i += 1;
      setLines(bootLines.slice(0, i));
      if (i >= bootLines.length) clearInterval(li);
    }, 150);

    const pi = setInterval(() => {
      setProgress((p) => {
        const n = Math.min(100, p + Math.random() * 22 + 12);
        if (n >= 100) clearInterval(pi);
        return n;
      });
    }, 115);

    const done = setTimeout(() => {
      sessionStorage.setItem("ms-booted", "1");
      finish();
    }, 1300);

    const skip = () => {
      sessionStorage.setItem("ms-booted", "1");
      finish();
    };
    window.addEventListener("keydown", skip);
    window.addEventListener("click", skip);
    window.addEventListener("touchstart", skip, { passive: true });
    return () => {
      clearInterval(li);
      clearInterval(pi);
      clearTimeout(done);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("click", skip);
      window.removeEventListener("touchstart", skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!booted && (
        <motion.div
          key="boot"
          exit={{ opacity: 0, scale: 1.03, filter: "blur(8px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex h-[100dvh] w-full max-w-[100vw] items-center justify-center overflow-hidden bg-[var(--bg)] px-5 py-6"
        >
          <div className="w-full max-w-[440px] min-w-0 font-mono text-xs sm:text-sm">
            <div className="mb-6 flex items-center gap-3.5 sm:mb-8 sm:gap-4">
              <motion.div
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl glass glow-ring sm:h-16 sm:w-16"
              >
                <span className="gradient-text font-display text-lg font-extrabold sm:text-2xl">
                  {profile.initials}
                </span>
                <span className="absolute inset-0 rounded-2xl border border-[var(--accent)]/45 animate-spin-slow" />
              </motion.div>
              <div className="min-w-0 flex-1">
                <div className="truncate font-display text-sm font-bold tracking-wide text-[var(--fg)] sm:text-base">
                  {ui.boot.booting[locale]}
                </div>
                <div className="truncate text-[11px] text-[var(--muted)] sm:text-xs">
                  v3.0 Studio · {profile.location[locale]}
                </div>
              </div>
            </div>

            <div className="min-h-[128px] space-y-1.5 text-[var(--fg-soft)] sm:min-h-[150px]">
              {lines.map((l, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex min-w-0 gap-2"
                >
                  <span className="shrink-0 text-[var(--accent)]">›</span>
                  <span className="min-w-0 break-words">{l}</span>
                </motion.div>
              ))}
              <span className="caret inline-block h-3.5 w-2 bg-[var(--accent)] align-middle sm:h-4" />
            </div>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)] sm:mt-6">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-[var(--muted)] sm:mt-3 sm:text-xs">
              <span>{Math.round(progress)}%</span>
              <span className="truncate animate-pulse">{ui.boot.skip[locale]}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
