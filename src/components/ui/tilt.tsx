"use client";
import { useRef } from "react";
import { useApp } from "@/components/providers";

// Zero-rerender GPU-accelerated 3D tilt wrapper for BOTH desktop mouse AND mobile touch.
// Mutates transform directly via ref so touching/hovering feels tactile with 0 React re-renders.
export default function Tilt({
  children,
  className = "",
  max = 12,
  glare = true,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { reducedMotion } = useApp();

  const applyTilt = (clientX: number, clientY: number, scale = 1) => {
    if (reducedMotion || !ref.current) return;
    if (resetTimer.current) {
      clearTimeout(resetTimer.current);
      resetTimer.current = null;
    }
    const r = ref.current.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (clientY - r.top) / r.height));
    const rx = (0.5 - py) * max * scale;
    const ry = (px - 0.5) * max * scale;
    ref.current.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.015,1.015,1)`;
    if (glare && glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.22), transparent 48%)`;
    }
  };

  const reset = (delay = 0) => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    const doReset = () => {
      if (ref.current) {
        ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
      }
      if (glareRef.current) {
        glareRef.current.style.opacity = "0";
      }
    };
    if (delay > 0) {
      resetTimer.current = setTimeout(doReset, delay);
    } else {
      doReset();
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={(e) => applyTilt(e.clientX, e.clientY, e.pointerType === "touch" ? 0.75 : 1)}
      onPointerDown={(e) => {
        if (e.pointerType === "touch") applyTilt(e.clientX, e.clientY, 0.75);
      }}
      onPointerUp={(e) => {
        if (e.pointerType === "touch") reset(340);
      }}
      onPointerCancel={() => reset(120)}
      onPointerLeave={() => reset(0)}
      onTouchStart={(e) => {
        const t = e.touches[0];
        if (t) applyTilt(t.clientX, t.clientY, 0.75);
      }}
      onTouchMove={(e) => {
        const t = e.touches[0];
        if (t) applyTilt(t.clientX, t.clientY, 0.75);
      }}
      onTouchEnd={() => reset(340)}
      onTouchCancel={() => reset(120)}
      style={{ transformStyle: "preserve-3d", transition: "transform 0.22s ease-out", willChange: "transform" }}
      className={`relative min-w-0 max-w-full ${className}`}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          style={{ opacity: 0, transition: "opacity 0.28s ease-out" }}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      )}
    </div>
  );
}
