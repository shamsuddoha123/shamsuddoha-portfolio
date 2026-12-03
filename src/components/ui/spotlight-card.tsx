"use client";
import { useRef, useState } from "react";
import { useApp } from "@/components/providers";

// Pointer-tracking spotlight surface that paints a subtle luminous bloom under
// the cursor — works cleanly in BOTH dark obsidian and light alabaster themes.
export default function SpotlightCard({
  children,
  className = "",
  spotlightSize = 320,
}: {
  children: React.ReactNode;
  className?: string;
  spotlightSize?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useApp();
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`group/spot relative overflow-hidden rounded-2xl glass transition-all duration-300 hover:border-[var(--border-strong)] ${className}`}
    >
      {/* Pointer-following soft studio spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(${spotlightSize}px circle at ${pos.x}px ${pos.y}px, var(--spotlight), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
