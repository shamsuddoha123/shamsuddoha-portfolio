"use client";
import { useEffect, useRef } from "react";
import { useApp } from "@/components/providers";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  z: number;
  r: number;
  tone: 0 | 1 | 2;
  shape: "dot" | "diamond" | "plus";
  phase: number;
};

type Ripple = {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
};

// Full-page fixed scroll-reactive, mouse-reactive & touch-reactive background.
// Zero per-frame layout reads, squared-distance culling, batched strokes,
// adaptive DPR/particle budgets, and visibility pausing for buttery 60-120fps.
export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme, reducedMotion, playTap } = useApp();
  const themeRef = useRef(theme);
  const playTapRef = useRef(playTap);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);
  useEffect(() => {
    playTapRef.current = playTap;
  }, [playTap]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const isCoarsePointer = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    let w = window.innerWidth;
    let h = window.innerHeight;
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - h);
    let scrollY = window.scrollY;
    let lastScrollY = scrollY;
    let scrollVelocity = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      maxScroll = Math.max(1, document.documentElement.scrollHeight - h);
      const dpr = Math.min(window.devicePixelRatio || 1, w < 768 ? 1.25 : 1.5);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(() => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    });
    ro.observe(document.body);

    const count = w < 640 ? 28 : w < 1024 ? 44 : 64;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => {
      const z = 0.35 + Math.random() * 0.65;
      const tone = (idx % 5 === 0 ? 0 : idx % 5 === 1 ? 1 : 2) as 0 | 1 | 2;
      const shape = idx % 9 === 0 ? "diamond" : idx % 13 === 0 ? "plus" : "dot";
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.36 * z,
        vy: (Math.random() - 0.5) * 0.28 * z,
        z,
        r: (shape === "dot" ? 1.6 + Math.random() * 2.1 : 3.2 + Math.random() * 2.4) * z,
        tone,
        shape,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const ripples: Ripple[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onTouchStart = (e: TouchEvent) => {
      const t0 = e.touches[0];
      if (!t0) return;
      pointer.x = t0.clientX;
      pointer.y = t0.clientY;
      pointer.active = true;
      if (!reducedMotion) {
        ripples.push({ x: t0.clientX, y: t0.clientY, r: 8, maxR: 165, alpha: 0.42 });
        if (ripples.length > 5) ripples.shift();
        playTapRef.current();
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      const t0 = e.touches[0];
      if (!t0) return;
      pointer.x = t0.clientX;
      pointer.y = t0.clientY;
      pointer.active = true;
    };
    const onTouchEnd = () => {
      pointer.active = false;
    };
    const onClick = (e: MouseEvent) => {
      if (reducedMotion || isCoarsePointer) return;
      ripples.push({ x: e.clientX, y: e.clientY, r: 8, maxR: 210, alpha: 0.42 });
      if (ripples.length > 5) ripples.shift();
      playTapRef.current();
    };

    let raf = 0;
    let t = 0;
    let prevTs = performance.now();
    let paused = document.hidden;

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused && !reducedMotion) {
        prevTs = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("click", onClick, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    const buckets: number[][][] = [
      [[], [], []],
      [[], [], []],
      [[], [], []],
    ];

    const draw = (now: number) => {
      if (paused) return;

      const dtScale = Math.min(2.2, Math.max(0.25, (now - prevTs) / 16.667));
      prevTs = now;

      const isDark = themeRef.current === "dark";
      const scrollProg = Math.min(1, Math.max(0, scrollY / maxScroll));
      const dScroll = scrollY - lastScrollY;
      lastScrollY = scrollY;
      scrollVelocity += (dScroll - scrollVelocity) * Math.min(1, 0.16 * dtScale);

      if (!reducedMotion) t += 0.011 * dtScale;

      ctx.clearRect(0, 0, w, h);

      const accentRGB = isDark ? "249, 115, 22" : "217, 72, 15";
      const accent2RGB = isDark ? "20, 184, 166" : "15, 118, 110";
      const neutralRGB = isDark ? "246, 243, 236" : "18, 19, 22";
      const paletteRGB = [accentRGB, accent2RGB, neutralRGB];

      // 1) Scroll-reactive topographic contour ribbons
      const stepX = w < 640 ? 48 : 36;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        const baseY = h * (0.24 + k * 0.27) + Math.sin(scrollProg * Math.PI * 2 + k * 1.4) * 52;
        const amp = 24 + k * 13;
        const freq = 0.0022 + k * 0.0007;
        const phase = t * (0.65 + k * 0.22) + scrollProg * 6.5 * (k % 2 === 0 ? 1 : -1);

        for (let x = 0; x <= w + stepX; x += stepX) {
          const wave =
            Math.sin(x * freq + phase) * amp +
            Math.cos(x * freq * 1.8 - phase * 0.7) * (amp * 0.35);
          let bend = 0;
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = baseY + wave - pointer.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < 48400) {
              const dist = Math.sqrt(dSq);
              bend = ((220 - dist) / 220) * (dy > 0 ? 22 : -22);
            }
          }
          const y = baseY + wave + bend;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const strokeRGB = paletteRGB[k];
        const strokeAlpha = isDark ? (k === 2 ? 0.08 : 0.17) : k === 2 ? 0.11 : 0.24;
        ctx.strokeStyle = `rgba(${strokeRGB}, ${strokeAlpha})`;
        ctx.lineWidth = k === 0 ? 1.5 : 1.15;
        ctx.stroke();
      }

      // 2) Orbiting architectural drafting rings
      const orbitX = w * (0.5 + Math.sin(scrollProg * Math.PI * 2.2) * 0.3);
      const orbitY = h * (0.48 + Math.cos(scrollProg * Math.PI * 1.6) * 0.18);
      const orbitRadius = Math.min(w, h) * 0.24;

      ctx.save();
      ctx.translate(orbitX, orbitY);
      ctx.rotate(t * 0.18 + scrollProg * 2.4);
      ctx.setLineDash([6, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, orbitRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${accentRGB}, ${isDark ? 0.14 : 0.22})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.rotate(-t * 0.34 - scrollProg * 4.2);
      ctx.setLineDash([3, 16]);
      ctx.beginPath();
      ctx.arc(0, 0, orbitRadius * 0.72, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${accent2RGB}, ${isDark ? 0.16 : 0.24})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 3) Parallax particles & batched constellation links
      const linkDist = w < 640 ? 96 : w < 1024 ? 120 : 145;
      const linkDistSq = linkDist * linkDist;
      const ptrDist = w < 640 ? 155 : 195;
      const ptrDistSq = ptrDist * ptrDist;

      for (let c = 0; c < 3; c++) {
        buckets[c][0].length = 0;
        buckets[c][1].length = 0;
        buckets[c][2].length = 0;
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx * dtScale;
          p.y += (p.vy - scrollVelocity * 0.2 * p.z) * dtScale;
          p.phase += 0.025 * dtScale;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < ptrDistSq && dSq > 1) {
              const dist = Math.sqrt(dSq);
              const force = ((ptrDist - dist) / ptrDist) * 0.45 * p.z * dtScale;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }

          if (p.x < -30) p.x = w + 30;
          else if (p.x > w + 30) p.x = -30;
          if (p.y < -30) p.y = h + 30;
          else if (p.y > h + 30) p.y = -30;
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const ratio = dSq / linkDistSq;
            const band = ratio < 0.25 ? 2 : ratio < 0.62 ? 1 : 0;
            const toneIdx = p.tone === 0 || q.tone === 0 ? 0 : p.tone === 1 ? 1 : 2;
            buckets[toneIdx][band].push(p.x, p.y, q.x, q.y);
          }
        }
      }

      const bandAlphas = isDark ? [0.06, 0.13, 0.21] : [0.07, 0.15, 0.23];
      ctx.lineWidth = isDark ? 0.85 : 1.0;
      for (let c = 0; c < 3; c++) {
        for (let b = 0; b < 3; b++) {
          const segs = buckets[c][b];
          if (segs.length === 0) continue;
          ctx.beginPath();
          for (let k = 0; k < segs.length; k += 4) {
            ctx.moveTo(segs[k], segs[k + 1]);
            ctx.lineTo(segs[k + 2], segs[k + 3]);
          }
          ctx.strokeStyle = `rgba(${paletteRGB[c]}, ${bandAlphas[b]})`;
          ctx.stroke();
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < ptrDistSq) {
            const fade = 1 - Math.sqrt(dSq) / ptrDist;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${accentRGB}, ${fade * (isDark ? 0.45 : 0.48)})`;
            ctx.lineWidth = 1.05;
            ctx.stroke();
          }
        }

        const pulse = 0.72 + Math.sin(p.phase) * 0.28;
        const rgb = paletteRGB[p.tone];
        const alpha = (isDark ? 0.72 : 0.68) * pulse * p.z;

        if (p.shape === "dot") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
          ctx.fill();
        } else if (p.shape === "diamond") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.PI / 4 + p.phase * 0.4);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
          ctx.lineWidth = 1.25;
          ctx.strokeRect(-p.r, -p.r, p.r * 2, p.r * 2);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.moveTo(p.x - p.r, p.y);
          ctx.lineTo(p.x + p.r, p.y);
          ctx.moveTo(p.x, p.y - p.r);
          ctx.lineTo(p.x, p.y + p.r);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }

      // 4) Expanding click/tap ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 4.5 * dtScale;
        rp.alpha *= Math.pow(0.94, dtScale);
        if (rp.r >= rp.maxR || rp.alpha <= 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accentRGB}, ${rp.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        if (rp.r > 24) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r * 0.62, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${accent2RGB}, ${rp.alpha * 0.65})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (!reducedMotion && !paused) {
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-[1]"
    />
  );
}
