"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  MessageSquare,
  Copy,
  ArrowUpRight,
  AlertCircle,
  Download,
  ExternalLink,
} from "lucide-react";
import { Github, Linkedin } from "@/components/ui/brand-icons";
import Section from "@/components/ui/section";
import SectionHeading from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import SpotlightCard from "@/components/ui/spotlight-card";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { profile } from "@/data/cv";
import { gmailComposeUrl } from "@/lib/links";

const FORMSPREE = process.env.NEXT_PUBLIC_FORMSPREE_ID;

type Status = "idle" | "sending" | "sent" | "activation" | "error";

export default function Contact() {
  const { locale, playClick, playHover } = useApp();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const prefilledGmail = gmailComposeUrl(
    profile.email,
    form.name ? `Portfolio inquiry from ${form.name}` : "Portfolio Inquiry",
    form.message
      ? `${form.message}\n\n— ${form.name || "Visitor"}${form.email ? ` (${form.email})` : ""}`
      : ""
  );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    playClick();
    setStatus("sending");

    try {
      if (FORMSPREE) {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error("formspree");
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5500);
        return;
      }

      // Direct delivery via FormSubmit.co AJAX endpoint — zero paid keys needed!
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _replyto: form.email,
          _subject: `Portfolio Message from ${form.name}`,
          message: form.message,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };

      const msgLower = String(data.message || "").toLowerCase();
      if (msgLower.includes("activat") || msgLower.includes("confirm")) {
        setStatus("activation");
        return;
      }

      if (res.ok && (data.success === true || data.success === "true")) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    playClick();
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const gmailHref = gmailComposeUrl(profile.email);

  const contacts = [
    {
      icon: <Mail size={18} />,
      label: profile.email,
      sub: "Gmail",
      href: gmailHref,
      copyable: true,
    },
    {
      icon: <Phone size={18} />,
      label: profile.phone,
      sub: locale === "bn" ? "ফোন" : "Phone",
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    {
      icon: <MapPin size={18} />,
      label: profile.location[locale],
      sub: locale === "bn" ? "অবস্থান" : "Location",
      href: undefined,
    },
    {
      icon: <Github size={18} />,
      label: `@${profile.githubUser}`,
      sub: "GitHub",
      href: profile.github,
    },
    {
      icon: <Linkedin size={18} />,
      label: "mdshamsuddoha902b8",
      sub: "LinkedIn",
      href: profile.linkedin,
    },
  ];

  const inputCls =
    "w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]/80 px-4 py-3 text-base sm:text-sm text-[var(--fg)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20";

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow={ui.nav.contact[locale]}
        title={ui.sections.contact[locale]}
        sub={
          locale === "bn"
            ? "প্রজেক্ট, কোলাবোরেশন বা যেকোনো প্রশ্নে সরাসরি বার্তা পাঠান।"
            : "Have a project in mind, collaboration idea, or just want to say hi? Drop a message."
        }
      />

      <div className="grid gap-8 md:grid-cols-2">
        {/* Form Card */}
        <Reveal dir="left">
          <SpotlightCard className="p-6 sm:p-7">
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  {ui.common.yourName[locale]}
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => {
                    if (status !== "idle") setStatus("idle");
                    setForm({ ...form, name: e.target.value });
                  }}
                  placeholder={ui.common.yourName[locale]}
                  className={inputCls}
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  {ui.common.yourEmail[locale]}
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    if (status !== "idle") setStatus("idle");
                    setForm({ ...form, email: e.target.value });
                  }}
                  placeholder={ui.common.yourEmail[locale]}
                  className={inputCls}
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  {ui.common.yourMsg[locale]}
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    if (status !== "idle") setStatus("idle");
                    setForm({ ...form, message: e.target.value });
                  }}
                  placeholder={ui.common.yourMsg[locale]}
                  className={`${inputCls} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                onMouseEnter={playHover}
                className="btn-sheen group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-soft)] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:scale-[1.015] disabled:opacity-70"
              >
                {status === "sent" ? (
                  <>
                    <Check size={18} /> {ui.common.sent[locale]}
                  </>
                ) : status === "sending" ? (
                  <>{ui.common.sending[locale]}</>
                ) : (
                  <>
                    <Send size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    {ui.common.sendMsg[locale]}
                  </>
                )}
              </button>

              {/* Status notices */}
              <AnimatePresence>
                {status === "sent" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--accent-2)]/35 bg-[var(--accent-2)]/10 p-3.5 text-xs leading-relaxed text-[var(--accent-2)]"
                  >
                    <Check size={16} className="mt-0.5 shrink-0" />
                    <span>
                      {locale === "bn"
                        ? `আপনার বার্তা সরাসরি ${profile.email} ইনবক্সে পাঠানো হয়েছে!`
                        : `Your message has been sent directly to ${profile.email}!`}
                    </span>
                  </motion.div>
                )}

                {status === "activation" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-2.5 rounded-xl border border-[var(--accent)]/35 bg-[var(--accent)]/10 p-3.5 text-xs leading-relaxed text-[var(--fg-soft)]"
                  >
                    <div className="flex items-start gap-2 text-[var(--accent)] font-semibold">
                      <AlertCircle size={15} className="mt-0.5 shrink-0" />
                      <span>
                        {locale === "bn"
                          ? "এককালীন ভেরিফিকেশন প্রয়োজন — আপনার Gmail ইনবক্স চেক করে FormSubmit অ্যাক্টিভেট করুন।"
                          : "One-time activation sent to Gmail — click Activate in your inbox once to receive all future form emails."}
                      </span>
                    </div>
                    <a
                      href={prefilledGmail}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] underline underline-offset-2"
                    >
                      {locale === "bn" ? "এখনই জিমেইলে পাঠান" : "Send via Gmail right now"} <ExternalLink size={12} />
                    </a>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-2 rounded-xl border border-[var(--accent)]/35 bg-[var(--accent)]/10 p-3.5 text-xs text-[var(--fg-soft)]"
                  >
                    <div className="flex items-center gap-2 font-semibold text-[var(--accent)]">
                      <AlertCircle size={15} />
                      {locale === "bn"
                        ? "সার্ভারের মাধ্যমে পাঠানো যায়নি। সরাসরি জিমেইলে পাঠান:"
                        : "Direct delivery was blocked by network. Send directly via Gmail:"}
                    </div>
                    <a
                      href={prefilledGmail}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-semibold text-white"
                    >
                      <Mail size={13} /> {locale === "bn" ? "জিমেইল খুলুন" : "Open pre-filled in Gmail"}
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Always-available direct Gmail compose link */}
              <div className="pt-1 text-center">
                <a
                  href={prefilledGmail}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={playHover}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg-soft)] transition hover:text-[var(--accent)]"
                >
                  <Mail size={13} />
                  {ui.common.sendViaGmail[locale]}
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </form>
          </SpotlightCard>
        </Reveal>

        {/* Direct Contacts Card */}
        <Reveal dir="right" i={1}>
          <SpotlightCard className="flex h-full flex-col p-6 sm:p-7">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-2)]">
              <MessageSquare size={15} /> {ui.common.orReach[locale]}
            </div>

            <div className="space-y-2.5">
              {contacts.map((c, i) => (
                <div
                  key={i}
                  className="group flex min-w-0 items-center gap-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]/60 p-2.5 transition hover:border-[var(--accent)]/60 hover:bg-[var(--bg-elev)]"
                >
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      onMouseEnter={playHover}
                      className="flex min-w-0 flex-1 items-center gap-3 p-1"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--accent)]/12 text-[var(--accent)] transition group-hover:bg-[var(--accent)] group-hover:text-white">
                        {c.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">{c.sub}</div>
                        <div className="truncate text-sm font-medium">{c.label}</div>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="shrink-0 text-[var(--muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      />
                    </a>
                  ) : (
                    <div className="flex min-w-0 flex-1 items-center gap-3 p-1">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--accent-2)]/12 text-[var(--accent-2)]">
                        {c.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">{c.sub}</div>
                        <div className="truncate text-sm font-medium">{c.label}</div>
                      </div>
                    </div>
                  )}

                  {c.copyable && (
                    <button
                      type="button"
                      onClick={copyEmail}
                      title={copied ? ui.common.copied[locale] : "Copy email"}
                      aria-label="Copy email"
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--border)] text-[var(--fg-soft)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {copied ? <Check size={15} className="text-[var(--accent-2)]" /> : <Copy size={15} />}
                    </button>
                  )}
                </div>
              ))}
            </div>

            <motion.a
              href={profile.resume}
              download
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              onMouseEnter={playHover}
              className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--accent)]/55 bg-[var(--accent)]/5 px-4 py-3.5 text-sm font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-white md:mt-auto"
            >
              <Download size={16} /> {ui.hero.cta2[locale]}
            </motion.a>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}
