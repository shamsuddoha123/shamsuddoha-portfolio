"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Send, X, Bot, User as UserIcon } from "lucide-react";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";

type Msg = { role: "user" | "model"; text: string };

export default function ChatWidget() {
  const { chatOpen, setChatOpen, locale, playClick, playHover } = useApp();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatOpen && msgs.length === 0) {
      setMsgs([{ role: "model", text: ui.chat.welcome[locale] }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatOpen]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    playClick();
    const history = [...msgs, { role: "user" as const, text: q }];
    setMsgs(history);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q, locale, history: msgs.slice(-8) }),
      });
      const data = await res.json();
      setMsgs((m) => [...m, { role: "model", text: data.reply || ui.chat.error[locale] }]);
    } catch {
      setMsgs((m) => [...m, { role: "model", text: ui.chat.error[locale] }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {/* floating launcher */}
      <AnimatePresence>
        {!chatOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              playClick();
              setChatOpen(true);
            }}
            onMouseEnter={playHover}
            aria-label={ui.chat.title[locale]}
            className="fixed bottom-4 right-4 z-[70] grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-soft)] text-white shadow-xl shadow-[var(--glow)] sm:bottom-5 sm:right-5 sm:h-14 sm:w-14"
          >
            <span className="absolute inset-0 rounded-2xl bg-[var(--accent)] opacity-35 blur-md animate-pulse" />
            <Sparkles className="relative" size={22} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* panel */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed bottom-3 left-3 right-3 z-[70] flex h-[min(78svh,600px)] flex-col overflow-hidden rounded-3xl glass glow-ring sm:bottom-4 sm:left-auto sm:right-4 sm:w-[min(94vw,410px)]"
          >
            {/* header */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] p-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-soft)] text-white">
                <Bot size={20} />
              </span>
              <div className="flex-1">
                <div className="text-sm font-bold">{ui.chat.title[locale]}</div>
                <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]" /> {ui.chat.subtitle[locale]}
                </div>
              </div>
              <button
                onClick={() => {
                  playClick();
                  setChatOpen(false);
                }}
                aria-label="Close"
                className="grid h-8 w-8 place-items-center rounded-lg text-[var(--fg-soft)] transition hover:bg-[var(--accent)]/12 hover:text-[var(--accent)]"
              >
                <X size={18} />
              </button>
            </div>

            {/* messages */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${
                      m.role === "user" ? "bg-[var(--accent)]/15 text-[var(--accent)]" : "bg-[var(--accent-2)]/15 text-[var(--accent-2)]"
                    }`}
                  >
                    {m.role === "user" ? <UserIcon size={14} /> : <Bot size={14} />}
                  </span>
                  <div
                    className={`max-w-[78%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.role === "user" ? "bg-[var(--accent)] text-white" : "bg-[var(--bg-elev)] text-[var(--fg-soft)] border border-[var(--border)]"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {busy && (
                <div className="flex gap-2.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[var(--accent-2)]/15 text-[var(--accent-2)]">
                    <Bot size={14} />
                  </span>
                  <div className="flex items-center gap-1 rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* suggestions */}
            {msgs.length <= 1 && (
              <div className="flex flex-wrap gap-2 px-4 pb-2">
                {ui.chat.suggest[locale].map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    onMouseEnter={playHover}
                    className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--fg-soft)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-[var(--border)] p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={ui.chat.placeholder[locale]}
                className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] px-3.5 py-2.5 text-base outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)] sm:text-sm"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Send"
                className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-soft)] text-white disabled:opacity-40"
              >
                <Send size={17} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
