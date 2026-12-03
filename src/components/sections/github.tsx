"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, GitFork, ArrowUpRight, FolderGit2, Users, BookMarked, Pin, Terminal } from "lucide-react";
import { Github } from "@/components/ui/brand-icons";
import Section from "@/components/ui/section";
import SectionHeading from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import SpotlightCard from "@/components/ui/spotlight-card";
import Counter from "@/components/ui/counter";
import { useApp } from "@/components/providers";
import { ui } from "@/data/ui";
import { profile, pinnedRepos } from "@/data/cv";

type LiveRepoMeta = {
  stars: number;
  forks: number;
};

type LiveStats = {
  publicRepos: number;
  followers: number;
  totalStars: number;
  byName: Record<string, LiveRepoMeta>;
};

export default function GithubSection() {
  const { locale, playHover } = useApp();
  const [live, setLive] = useState<LiveStats | null>(null);

  // Quietly sync real live stats (repo count, followers, star/fork counts)
  // WITHOUT ever altering the permanent curated list of pinned flagship repos!
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.githubUser}`),
          fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100`),
        ]);
        if (!uRes.ok || !rRes.ok) return;
        const uData = (await uRes.json()) as { public_repos?: number; followers?: number };
        const rData = (await rRes.json()) as { name: string; stargazers_count: number; forks_count: number }[];
        if (!alive || !Array.isArray(rData)) return;

        const byName: Record<string, LiveRepoMeta> = {};
        let totalStars = 0;
        for (const r of rData) {
          totalStars += r.stargazers_count || 0;
          byName[r.name.toLowerCase()] = {
            stars: r.stargazers_count || 0,
            forks: r.forks_count || 0,
          };
        }
        setLive({
          publicRepos: uData.public_repos ?? rData.length,
          followers: uData.followers ?? 0,
          totalStars,
          byName,
        });
      } catch {
        // Curated static showcase always renders cleanly even if GitHub API is offline/rate-limited.
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const kpis = [
    { icon: <Pin size={17} />, val: pinnedRepos.length, label: ui.common.pinned[locale] },
    { icon: <BookMarked size={17} />, val: live?.publicRepos ?? 38, label: ui.common.repos[locale] },
    { icon: <Users size={17} />, val: live?.followers ?? 5, label: ui.common.followers[locale] },
    { icon: <Star size={17} />, val: live?.totalStars ?? 0, label: ui.common.stars[locale] },
  ];

  return (
    <Section id="github">
      <SectionHeading
        eyebrow={ui.nav.github[locale]}
        title={ui.sections.github[locale]}
        sub={ui.common.pinnedSub[locale]}
      />

      {/* Clean typographic KPI strip — zero rainbow bars or colorful image clutter */}
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {kpis.map((s, i) => (
          <Reveal key={s.label} i={i} dir="scale">
            <SpotlightCard className="p-5">
              <div className="flex items-center justify-between">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--accent)]/12 text-[var(--accent)]">
                  {s.icon}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">GH</span>
              </div>
              <div className="mt-3 font-display text-3xl font-extrabold">
                <Counter to={s.val} />
              </div>
              <div className="text-xs font-medium text-[var(--fg-soft)]">{s.label}</div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      {/* Permanent Curated Flagship Repositories — never overwritten by newer minor repos */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {pinnedRepos.map((repo, i) => {
          const meta = live?.byName[repo.repo.toLowerCase()];
          const stars = meta?.stars ?? repo.defaultStars ?? 0;
          const forks = meta?.forks ?? repo.defaultForks ?? 0;

          return (
            <Reveal key={repo.repo} i={i % 3}>
              <SpotlightCard className="h-full">
                <motion.a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={playHover}
                  whileHover={{ y: -4 }}
                  whileTap={{ y: -3, scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="group relative flex h-full flex-col p-6"
                >
                  {/* Top bar: Pinned badge + external arrow */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                      <Pin size={10} />
                      {repo.badge[locale]}
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
                      <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Repo slug */}
                  <div className="mt-4 flex min-w-0 items-center gap-2 font-mono text-xs text-[var(--muted)]">
                    <FolderGit2 size={14} className="shrink-0 text-[var(--accent-2)]" />
                    <span className="truncate">{profile.githubUser}/{repo.repo}</span>
                  </div>

                  {/* Title & description */}
                  <h3 className="mt-2 text-lg font-bold tracking-tight transition-colors group-hover:text-[var(--accent)]">
                    {repo.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--fg-soft)]">
                    {repo.description[locale]}
                  </p>

                  {/* Tech tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {repo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-elev)]/75 px-2 py-0.5 font-mono text-[11px] text-[var(--fg-soft)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer metadata */}
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3.5 font-mono text-xs text-[var(--muted)]">
                    <span className="flex items-center gap-1.5 text-[var(--fg-soft)]">
                      <Terminal size={12} className="text-[var(--accent-2)]" />
                      {repo.language}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Star size={12} /> {stars}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork size={12} /> {forks}
                      </span>
                    </div>
                  </div>
                </motion.a>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={playHover}
          className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <Github size={17} /> @{profile.githubUser}
          <ArrowUpRight size={15} />
        </a>
      </div>
    </Section>
  );
}
