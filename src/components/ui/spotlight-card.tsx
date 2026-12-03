"use client";
import { useRef } from "react";
import { useApp } from "@/components/providers";

// Zero-rerender pointer-tracking spotlight card: mutates CSS custom properties
// directly on the DOM node so hover never triggers React re-renders.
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

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === "touch" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
    ref.current.style.setProperty("--spot-o", "1");
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.setProperty("--spot-o", "0");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ ["--spot-size" as string]: `${spotlightSize}px` }}
      className={`group/spot relative min-w-0 max-w-full overflow-hidden rounded-2xl glass transition-[border-color,box-shadow] duration-300 hover:border-[var(--border-strong)] ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: "var(--spot-o, 0)",
          background:
            "radial-gradient(var(--spot-size, 320px) circle at var(--mx, 50%) var(--my, 50%), var(--spotlight), transparent 65%)",
        }}
      />
      <div className="relative z-10 h-full min-w-0">{children}</div>
    </div>
  );
}
