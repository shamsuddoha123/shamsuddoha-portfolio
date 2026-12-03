"use client";
// Global app state: theme (dark/light), locale (en/bn), experience mode (os/fast),
// studio soundscape (strictly OFF by default), and overlay toggles.
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { Locale } from "@/data/ui";
import { soundEngine } from "@/lib/sound";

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
  playTap: () => void;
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
  // Strictly OFF by default on every visit (never auto-plays audio unexpectedly)
  const [sound, setSound] = useState<boolean>(false);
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

  // Mute ambient sound cleanly when tab goes to background
  useEffect(() => {
    const onVis = () => soundEngine.setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      soundEngine.setEnabled(false);
    };
  }, []);

  const toggleSound = useCallback(() => {
    setSound((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const playClick = useCallback(() => soundEngine.playClick(), []);
  const playHover = useCallback(() => soundEngine.playHover(), []);
  const playTap = useCallback(() => soundEngine.playTap(), []);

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
    toggleSound,
    setChatOpen,
    setPaletteOpen,
    setBooted,
    playClick,
    playHover,
    playTap,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
