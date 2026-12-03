"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home,
  User,
  Code2,
  FolderGit2,
  Award,
  GraduationCap,
  Mail,
  Sun,
  Moon,
  Languages,
  Download,
  Sparkles,
  Gauge,
  Cpu,
  Search,
  CornerDownLeft,
} from "lucide-react";
import { Github, Linkedin } from "@/components/ui/brand-icons";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { profile } from "@/data/cv";

type Item = { id: string; label: string; icon: React.ReactNode; run: () => void; group: string };

export default function CommandPalette() {
  const app = useApp();
  const { paletteOpen, setPaletteOpen, locale } = app;
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const go = (id: string) => {
    setPaletteOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const items: Item[] = useMemo(() => {
    const nav: [string, React.ReactNode][] = [
      ["home", <Home size={16} key="h" />],
      ["about", <User size={16} key="a" />],
      ["skills", <Code2 size={16} key="s" />],
      ["projects", <FolderGit2 size={16} key="p" />],
      ["github", <Github size={16} key="g" />],
      ["linkedin", <Linkedin size={16} key="l" />],
      ["honors", <Award size={16} key="ho" />],
      ["education", <GraduationCap size={16} key="ed" />],
      ["contact", <Mail size={16} key="c" />],
    ];
    const navItems: Item[] = nav.map(([id, icon]) => ({
      id: `nav-${id}`,
      label: ui.nav[id as keyof typeof ui.nav][locale],
      icon,
      group: ui.palette.nav[locale],
      run: () => go(id),
    }));
    const actions: Item[] = [
      {
        id: "theme",
        label: ui.palette.toggleTheme[locale],
        icon: app.theme === "dark" ? <Sun size={16} /> : <Moon size={16} />,
        group: ui.palette.actions[locale],
        run: () => {
          app.toggleTheme();
          setPaletteOpen(false);
        },
      },
      {
        id: "lang",
        label: ui.palette.toggleLang[locale],
        icon: <Languages size={16} />,
        group: ui.palette.actions[locale],
        run: () => {
          app.toggleLocale();
          setPaletteOpen(false);
        },
      },
      {
        id: "mode",
        label: app.mode === "os" ? ui.common.fastMode[locale] : ui.common.osMode[locale],
        icon: app.mode === "os" ? <Gauge size={16} /> : <Cpu size={16} />,
        group: ui.palette.actions[locale],
        run: () => {
          app.toggleMode();
          setPaletteOpen(false);
        },
      },
      {
        id: "chat",
        label: ui.palette.openChat[locale],
        icon: <Sparkles size={16} />,
        group: ui.palette.actions[locale],
        run: () => {
          setPaletteOpen(false);
          app.setChatOpen(true);
        },
      },
      {
        id: "cv",
        label: ui.palette.downloadCv[locale],
        icon: <Download size={16} />,
        group: ui.palette.actions[locale],
        run: () => {
          window.open(profile.resume, "_blank");
          setPaletteOpen(false);
        },
      },
    ];
    return [...navItems, ...actions];
  }, [locale, app.theme, app.mode]); // eslint-disable-line react-hooks/exhaustive-deps

  const filtered = useMemo(() => {
    if (!q.trim()) return items;
    const s = q.toLowerCase();
    return items.filter((i) => i.label.toLowerCase().includes(s) || i.id.includes(s));
  }, [q, items]);

  useEffect(() => {
    if (paletteOpen) {
      setQ("");
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [paletteOpen]);

  useEffect(() => setSel(0), [q]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => (s + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => (s - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[sel]?.run();
    }
  };

  const groups = useMemo(() => {
    const map = new Map<string, Item[]>();
    filtered.forEach((i) => {
      if (!map.has(i.group)) map.set(i.group, []);
      map.get(i.group)!.push(i);
    });
    return [...map.entries()];
  }, [filtered]);

  let flatIndex = -1;

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] grid place-items-start justify-center bg-black/55 p-4 pt-[12vh] backdrop-blur-sm"
          onClick={() => setPaletteOpen(false)}
        >
          <motion.div
            initial={{ y: 16, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 10, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-[min(92vw,560px)] overflow-hidden rounded-2xl glass glow-ring"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4">
              <Search size={18} className="text-[var(--accent)]" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKey}
                placeholder={ui.palette.placeholder[locale]}
                className="w-full bg-transparent py-4 text-[var(--fg)] outline-none placeholder:text-[var(--muted)]"
              />
              <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">ESC</kbd>
            </div>
            <div className="max-h-[52vh] overflow-y-auto p-2">
              {groups.length === 0 && <div className="px-3 py-6 text-center text-sm text-[var(--muted)]">—</div>}
              {groups.map(([group, gitems]) => (
                <div key={group} className="mb-1">
                  <div className="px-3 pb-1 pt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                    {group}
                  </div>
                  {gitems.map((it) => {
                    flatIndex += 1;
                    const idx = flatIndex;
                    return (
                      <button
                        key={it.id}
                        onMouseEnter={() => setSel(idx)}
                        onClick={it.run}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                          sel === idx ? "bg-[var(--accent)]/12 text-[var(--fg)]" : "text-[var(--fg-soft)]"
                        }`}
                      >
                        <span className="text-[var(--accent)]">{it.icon}</span>
                        <span className="flex-1">{it.label}</span>
                        {sel === idx && <CornerDownLeft size={14} className="text-[var(--muted)]" />}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
