"use client";
import { useEffect, useRef } from "react";
import { useApp } from "@/components/providers";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  z: number; // depth plane: 0.35 (far) .. 1.0 (near)
  r: number;
  tone: 0 | 1 | 2; // 0 = accent, 1 = accent2, 2 = neutral ink/ivory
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

// Full-page fixed scroll-reactive & pointer-reactive interactive background.
// Engineered explicitly for crisp visibility in BOTH Dark and Light themes!
export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme, reducedMotion } = useApp();
  const themeRef = useRef(theme);
  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = w < 768 ? 46 : 84;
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
    const mouse = { x: -9999, y: -9999, active: false };
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    const onClick = (e: MouseEvent) => {
      if (reducedMotion) return;
      ripples.push({ x: e.clientX, y: e.clientY, r: 8, maxR: 220, alpha: 0.45 });
      if (ripples.length > 6) ripples.shift();
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("click", onClick, { passive: true });

    let raf = 0;
    let t = 0;

    const draw = () => {
      const isDark = themeRef.current === "dark";
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - h);
      const scrollProg = Math.min(1, Math.max(0, scrollY / maxScroll));
      const dScroll = scrollY - lastScrollY;
      lastScrollY = scrollY;
      scrollVelocity += (dScroll - scrollVelocity) * 0.14;

      if (!reducedMotion) t += 0.011;

      ctx.clearRect(0, 0, w, h);

      // Theme-specific high-contrast palettes so BOTH light & dark look unmistakable
      const accentRGB = isDark ? "249, 115, 22" : "217, 72, 15"; // Molten Copper / Swiss Vermilion
      const accent2RGB = isDark ? "20, 184, 166" : "15, 118, 110"; // Mineral Teal / Deep Pine-Teal
      const neutralRGB = isDark ? "246, 243, 236" : "18, 19, 22"; // Warm Ivory / Printmaker Ink

      // 1) Flowing scroll-reactive topographic contour ribbons spanning the entire viewport
      const ribbonCount = 3;
      for (let k = 0; k < ribbonCount; k++) {
        ctx.beginPath();
        const baseY = h * (0.24 + k * 0.27) + Math.sin(scrollProg * Math.PI * 2 + k * 1.4) * 55;
        const amp = 26 + k * 14;
        const freq = 0.0022 + k * 0.0007;
        const phase = t * (0.65 + k * 0.22) + scrollProg * 6.5 * (k % 2 === 0 ? 1 : -1);

        for (let x = 0; x <= w; x += 28) {
          const wave =
            Math.sin(x * freq + phase) * amp +
            Math.cos(x * freq * 1.8 - phase * 0.7) * (amp * 0.35);
          // subtle cursor bend
          let bend = 0;
          if (mouse.active) {
            const dx = x - mouse.x;
            const dy = baseY + wave - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 220) {
              bend = ((220 - dist) / 220) * (dy > 0 ? 22 : -22);
            }
          }
          const y = baseY + wave + bend;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const strokeRGB = k === 0 ? accentRGB : k === 1 ? accent2RGB : neutralRGB;
        const strokeAlpha = isDark
          ? k === 2
            ? 0.08
            : 0.17
          : k === 2
          ? 0.11
          : 0.24;
        ctx.strokeStyle = `rgba(${strokeRGB}, ${strokeAlpha})`;
        ctx.lineWidth = k === 0 ? 1.5 : 1.15;
        ctx.stroke();
      }

      // 2) Subtle orbiting architectural rings that drift along scroll
      const orbitX = w * (0.5 + Math.sin(scrollProg * Math.PI * 2.2) * 0.34);
      const orbitY = h * (0.48 + Math.cos(scrollProg * Math.PI * 1.6) * 0.2);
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

      // 3) Update + draw depth-layered parallax particles & interactive constellation links
      const linkDist = w < 768 ? 110 : 148;
      const mouseDist = 200;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          p.x += p.vx;
          // Scroll-reactive vertical parallax! Scrolling down glides particles upward by depth
          p.y += p.vy - scrollVelocity * 0.22 * p.z;
          p.phase += 0.025;

          // Gentle magnetic reaction near cursor
          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < mouseDist && dist > 1) {
              const force = ((mouseDist - dist) / mouseDist) * 0.45 * p.z;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }

          // Wrap seamlessly across viewport bounds
          if (p.x < -30) p.x = w + 30;
          if (p.x > w + 30) p.x = -30;
          if (p.y < -30) p.y = h + 30;
          if (p.y > h + 30) p.y = -30;
        }

        // Draw links to nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            const fade = 1 - d / linkDist;
            const lineRGB = p.tone === 0 || q.tone === 0 ? accentRGB : p.tone === 1 ? accent2RGB : neutralRGB;
            const alpha = fade * (isDark ? 0.22 : 0.24);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${alpha})`;
            ctx.lineWidth = isDark ? 0.85 : 1.0;
            ctx.stroke();
          }
        }

        // Draw luminous cursor tether threads
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < mouseDist) {
            const fade = 1 - d / mouseDist;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${accentRGB}, ${fade * (isDark ? 0.46 : 0.50)})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        // Render node
        const pulse = 0.72 + Math.sin(p.phase) * 0.28;
        const rgb = p.tone === 0 ? accentRGB : p.tone === 1 ? accent2RGB : neutralRGB;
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
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(-p.r, 0);
          ctx.lineTo(p.r, 0);
          ctx.moveTo(0, -p.r);
          ctx.lineTo(0, p.r);
          ctx.stroke();
          ctx.restore();
        }
      }

      // 4) Expanding click shockwave ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 4.5;
        rp.alpha *= 0.94;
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

      if (!reducedMotion) {
        raf = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("click", onClick);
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
