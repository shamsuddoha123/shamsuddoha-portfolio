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
    }, 200);

    const pi = setInterval(() => {
      setProgress((p) => {
        const n = Math.min(100, p + Math.random() * 18 + 8);
        if (n >= 100) clearInterval(pi);
        return n;
      });
    }, 150);

    const done = setTimeout(() => {
      sessionStorage.setItem("ms-booted", "1");
      finish();
    }, 1900);

    const skip = () => {
      sessionStorage.setItem("ms-booted", "1");
      finish();
    };
    window.addEventListener("keydown", skip);
    window.addEventListener("click", skip);
    return () => {
      clearInterval(li);
      clearInterval(pi);
      clearTimeout(done);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("click", skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!booted && (
        <motion.div
          key="boot"
          exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[var(--bg)]"
        >
          <div className="w-[min(90vw,520px)] font-mono text-sm">
            <div className="mb-8 flex items-center gap-4">
              <motion.div
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid h-16 w-16 place-items-center rounded-2xl glass glow-ring"
              >
                <span className="gradient-text font-display text-2xl font-extrabold">{profile.initials}</span>
                <span className="absolute inset-0 rounded-2xl border border-[var(--accent)]/45 animate-spin-slow" />
              </motion.div>
              <div>
                <div className="font-display text-base font-bold tracking-wide text-[var(--fg)]">
                  {ui.boot.booting[locale]}
                </div>
                <div className="text-xs text-[var(--muted)]">v3.0 Studio · {profile.location[locale]}</div>
              </div>
            </div>

            <div className="min-h-[150px] space-y-1.5 text-[var(--fg-soft)]">
              {lines.map((l, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex gap-2">
                  <span className="text-[var(--accent)]">›</span>
                  <span>{l}</span>
                </motion.div>
              ))}
              <span className="caret inline-block h-4 w-2 bg-[var(--accent)] align-middle" />
            </div>

            <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            <div className="mt-3 flex justify-between text-xs text-[var(--muted)]">
              <span>{Math.round(progress)}%</span>
              <span className="animate-pulse">{ui.boot.skip[locale]}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
