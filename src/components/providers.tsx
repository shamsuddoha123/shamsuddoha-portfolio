"use client";
// Global app state: theme (dark/light), locale (en/bn), experience mode (os/fast),
// sound, and overlay toggles (chat, command palette). All persisted to localStorage.
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { Locale } from "@/data/ui";

type Theme = "dark" | "light";
type Mode = "os" | "fast";

type AppState = {
  theme: Theme;
  locale: Locale;
  mode: Mode;
  sound: boolean;
  chatOpen: boolean;
  paletteOpen: boolean;
  booted: boolean;
  reducedMotion: boolean;
  toggleTheme: () => void;
  toggleLocale: () => void;
  toggleMode: () => void;
  toggleSound: () => void;
  setChatOpen: (v: boolean) => void;
  setPaletteOpen: (v: boolean) => void;
  setBooted: (v: boolean) => void;
  playClick: () => void;
  playHover: () => void;
};

const Ctx = createContext<AppState | null>(null);

export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useApp must be used within AppProvider");
  return c;
}

function usePersisted<T>(key: string, initial: T, validate?: (v: unknown) => v is T): [T, (v: T) => void] {
  const [val, setVal] = useState<T>(initial);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw);
        if (!validate || validate(parsed)) {
          setVal(parsed as T);
        }
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const set = useCallback(
    (v: T) => {
      setVal(v);
      try {
        localStorage.setItem(key, JSON.stringify(v));
      } catch {}
    },
    [key]
  );
  return [val, set];
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = usePersisted<Theme>(
    "ms-theme-v3",
    "dark",
    (v): v is Theme => v === "dark" || v === "light"
  );
  const [locale, setLocale] = usePersisted<Locale>(
    "ms-locale",
    "en",
    (v): v is Locale => v === "en" || v === "bn"
  );
  const [mode, setMode] = usePersisted<Mode>(
    "ms-mode-v3",
    "os",
    (v): v is Mode => v === "os" || v === "fast"
  );
  const [sound, setSound] = usePersisted<boolean>("ms-sound", false);
  const [chatOpen, setChatOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [booted, setBooted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // apply theme + locale to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReducedMotion(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // tiny WebAudio blips — no asset files needed, respects sound flag
  const beep = useCallback(
    (freq: number, dur: number, vol: number) => {
      if (!sound) return;
      try {
        const AC = window.AudioContext || (window as any).webkitAudioContext;
        const ac = new AC();
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.value = vol;
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start();
        gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
        osc.stop(ac.currentTime + dur);
        setTimeout(() => ac.close(), dur * 1000 + 60);
      } catch {}
    },
    [sound]
  );

  const playClick = useCallback(() => beep(660, 0.08, 0.04), [beep]);
  const playHover = useCallback(() => beep(880, 0.04, 0.02), [beep]);

  // keyboard: Cmd/Ctrl+K palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
      if (e.key === "Escape") {
        setPaletteOpen(false);
        setChatOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value: AppState = {
    theme,
    locale,
    mode,
    sound,
    chatOpen,
    paletteOpen,
    booted,
    reducedMotion,
    toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
    toggleLocale: () => setLocale(locale === "en" ? "bn" : "en"),
    toggleMode: () => setMode(mode === "os" ? "fast" : "os"),
    toggleSound: () => setSound(!sound),
    setChatOpen,
    setPaletteOpen,
    setBooted,
    playClick,
    playHover,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
