"use client";
import { useRef } from "react";
import { useApp } from "@/components/providers";

// Zero-rerender pointer-tracking spotlight card for BOTH mouse AND mobile touch:
// mutates CSS custom properties directly on the DOM node so touching or hovering
// illuminates the card with zero React re-renders.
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
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { reducedMotion } = useApp();

  const lightAt = (clientX: number, clientY: number) => {
    if (reducedMotion || !ref.current) return;
    if (fadeTimer.current) {
      clearTimeout(fadeTimer.current);
      fadeTimer.current = null;
    }
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${clientY - rect.top}px`);
    ref.current.style.setProperty("--spot-o", "1");
    ref.current.classList.add("is-touched");
  };

  const clearLight = (delay = 0) => {
    if (fadeTimer.current) clearTimeout(fadeTimer.current);
    const hide = () => {
      if (!ref.current) return;
      ref.current.style.setProperty("--spot-o", "0");
      ref.current.classList.remove("is-touched");
    };
    if (delay > 0) {
      fadeTimer.current = setTimeout(hide, delay);
    } else {
      hide();
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    lightAt(e.clientX, e.clientY);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") lightAt(e.clientX, e.clientY);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") clearLight(380);
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (t) lightAt(t.clientX, t.clientY);
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (t) lightAt(t.clientX, t.clientY);
  };

  const onTouchEnd = () => clearLight(380);

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => clearLight(150)}
      onPointerLeave={() => clearLight(0)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      style={{ ["--spot-size" as string]: `${spotlightSize}px` }}
      className={`group/spot relative min-w-0 max-w-full overflow-hidden rounded-2xl glass transition-[border-color,box-shadow,transform] duration-300 hover:border-[var(--accent)]/55 hover:glow-ring ${className}`}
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
