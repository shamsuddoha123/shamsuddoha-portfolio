"use client";
import { motion, type Variants } from "framer-motion";
import { useApp } from "@/components/providers";

type Dir = "up" | "left" | "right" | "scale";

function makeVariants(dir: Dir): Variants {
  const hidden =
    dir === "left"
      ? { opacity: 0, x: -32, y: 0 }
      : dir === "right"
      ? { opacity: 0, x: 32, y: 0 }
      : dir === "scale"
      ? { opacity: 0, scale: 0.92, y: 14 }
      : { opacity: 0, y: 30 };

  return {
    hidden,
    show: (i: number = 0) => ({
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 },
    }),
  };
}

export function Reveal({
  children,
  i = 0,
  dir = "up",
  className,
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
  if (reducedMotion) {
    const Tag = as as React.ElementType<React.HTMLAttributes<HTMLElement>>;
    return <Tag className={className}>{children}</Tag>;
  }
  return (
    <MotionTag
      className={className}
      custom={i}
      variants={makeVariants(dir)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-70px" }}
    >
      {children}
    </MotionTag>
  );
}
