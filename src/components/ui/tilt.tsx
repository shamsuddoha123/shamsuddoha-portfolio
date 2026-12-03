"use client";
import { useRef, useState } from "react";
import { useApp } from "@/components/providers";

// Pointer-driven 3D tilt wrapper. Disabled under reduced motion.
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
  const { reducedMotion } = useApp();
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [gl, setGl] = useState<React.CSSProperties>({ opacity: 0 });

  const onMove = (e: React.MouseEvent) => {
    if (reducedMotion || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * max;
    const ry = (px - 0.5) * max;
    setStyle({ transform: `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)` });
    if (glare)
      setGl({
        opacity: 1,
        background: `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.22), transparent 45%)`,
      });
  };

  const reset = () => {
    setStyle({ transform: "perspective(900px) rotateX(0) rotateY(0) scale(1)" });
    setGl({ opacity: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ transformStyle: "preserve-3d", transition: "transform 0.2s ease-out", ...style }}
      className={`relative ${className}`}
    >
      {children}
      {glare && <div style={{ transition: "opacity 0.3s", ...gl }} className="pointer-events-none absolute inset-0 rounded-[inherit]" />}
    </div>
  );
}
