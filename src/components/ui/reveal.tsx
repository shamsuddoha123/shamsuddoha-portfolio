"use client";
import { motion, type Variants } from "framer-motion";
import { useApp } from "@/components/providers";

type Dir = "up" | "left" | "right" | "scale";

function makeVariants(dir: Dir): Variants {
  const hidden =
    dir === "left"
      ? { opacity: 0, x: -16, y: 0 }
      : dir === "right"
      ? { opacity: 0, x: 16, y: 0 }
      : dir === "scale"
      ? { opacity: 0, scale: 0.94, y: 12 }
      : { opacity: 0, y: 22 };

  return {
    hidden,
    show: (i: number = 0) => ({
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 },
    }),
  };
}

export function Reveal({
  children,
  i = 0,
  dir = "up",
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  i?: number;
  dir?: Dir;
  className?: string;
  as?: "div" | "li" | "span";
}) {
  const { reducedMotion } = useApp();
  const MotionTag = motion[as] as typeof motion.div;
  const cls = `min-w-0 ${className}`.trim();

  if (reducedMotion) {
    const Tag = as as React.ElementType<React.HTMLAttributes<HTMLElement>>;
    return <Tag className={cls}>{children}</Tag>;
  }
  return (
    <MotionTag
      className={cls}
      custom={i}
      variants={makeVariants(dir)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: "some" }}
    >
      {children}
    </MotionTag>
  );
}
