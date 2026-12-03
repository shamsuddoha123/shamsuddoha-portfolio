# Shamsuddoha OS — Interactive Portfolio

A bootable, OS-style **3D interactive portfolio** for **Md. Shamsuddoha** — built with Next.js 16, React 19, Three.js and a free Gemini-powered AI assistant. Bilingual (English / বাংলা), dark + light, buttery-fast.

> Everything here runs on **100% free** services. No paid API keys required.

---

## ✨ Features

- **Boot sequence** — an "operating system" cold-boot animation on first visit (skippable, remembered per session).
- **Two experiences** — **OS Mode** (live 3D hero scene) and **Fast Mode** (zero-3D, instant scroll) toggled from the navbar.
- **3D hero** — Three.js particle field + distorting core blob with mouse parallax (`@react-three/fiber` + `drei`), lazy-loaded so it never blocks first paint.
- **Bilingual** — instant English ⇄ বাংলা toggle (custom lightweight i18n, no route changes). Dedicated Bengali webfont.
- **Dark / Light** — persisted, no flash-of-wrong-theme (pre-paint inline script).
- **Live GitHub** — repos, stars, followers and a language-breakdown bar fetched live from the GitHub REST API (no key, client-side).
- **Curated LinkedIn feed** — real posts as filterable cards that click through to LinkedIn.
- **AI assistant** — a chat widget trained on the CV via Google Gemini (free tier). Falls back to a built-in offline responder when no key is set, so it always answers.
- **Command palette** — `⌘K` / `Ctrl+K` to jump anywhere or trigger actions.
- **Motion everywhere** — Framer Motion + GSAP, custom cursor, tilt cards, animated counters — all respecting `prefers-reduced-motion`.
- Projects, experience timeline, honors, education, animated contact form.

---

## 🧱 Tech stack

| Area | Tech |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript) |
| UI | React 19, Tailwind CSS v4 |
| 3D | Three.js, @react-three/fiber, @react-three/drei |
| Animation | Framer Motion, GSAP |
| Icons | lucide-react (+ local brand marks) |
| AI | @google/generative-ai (Gemini) |
| Hosting | Vercel (free) |

---

## 🚀 Run locally

```bash
# 1. install
npm install

# 2. (optional) add free keys
cp .env.example .env.local
#   → paste a free Gemini key from https://aistudio.google.com/apikey
#   → the site works fully without it (offline AI fallback)

# 3. dev
npm run dev
# open http://localhost:3000

# production build
npm run build && npm start
```

Requires Node 18.18+ (Node 20+ recommended).

---

## 🔑 Free API keys

| Service | Needed? | Cost | Where |
|---|---|---|---|
| **Google Gemini** | optional | Free tier | https://aistudio.google.com/apikey |
| **Formspree** | optional | Free tier | https://formspree.io |
| **GitHub API** | none | Free, no key | used client-side (60 req/hr/IP) |

Set them in `.env.local` (see `.env.example`). Nothing here ever requires a credit card.

---

## ☁️ Deploy to Vercel (free)

1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) → import the repo.
3. Framework preset auto-detects **Next.js** — no config needed.
4. (Optional) add environment variables `GEMINI_API_KEY` and `NEXT_PUBLIC_FORMSPREE_ID` in **Settings → Environment Variables**.
5. Deploy. Done — free `*.vercel.app` URL with HTTPS.

Any static/Node host works too (`npm run build` output is standard Next.js).

---

## 🗂️ Structure

```
src/
  app/
    layout.tsx          fonts, metadata, pre-paint theme, providers
    page.tsx            assembles all sections
    globals.css         Tailwind v4 tokens, themes, keyframes
    api/chat/route.ts   Gemini endpoint (+ offline fallback)
  components/
    providers.tsx       theme / locale / mode / sound state
    shell.tsx           aurora, cursor, boot, navbar, footer, overlays
    chrome/             navbar, boot-screen, cursor, command-palette, chat-widget, footer, scroll-progress
    sections/           hero, about, skills, experience, projects, github, linkedin, honors, education, contact
    three/              hero-scene (R3F)
    ui/                 reveal, section, tilt, counter, section-heading, brand-icons
  data/
    cv.ts               profile, skills, projects, honors, education (bilingual)
    linkedin.ts         curated LinkedIn posts
    ui.ts               UI string dictionary (en/bn)
  lib/
    knowledge.ts        CV knowledge for the AI + offline responder
public/
  photo_headshot.jpg    profile photo
  Md_Shamsuddoha-CV.pdf downloadable résumé
```

---

## ⚙️ Customization

- **Content** → edit `src/data/cv.ts`, `src/data/linkedin.ts`, `src/data/ui.ts`.
- **GitHub user** → `profile.githubUser` in `cv.ts`.
- **Colors / theme** → CSS variables in `src/app/globals.css` (`:root` and `.dark`).
- **AI knowledge** → `src/lib/knowledge.ts`.

---

Built with Next.js, Three.js & AI. © Md. Shamsuddoha.
