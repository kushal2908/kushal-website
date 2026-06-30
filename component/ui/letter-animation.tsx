"use client";

import { motion } from "motion/react";

interface LetterAnimationProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  variant?: "rotate" | "fade" | "typewriter";
}

const variants = {
  rotate: {
    initial: { opacity: 0, y: 30, rotateX: -90 },
    animate: { opacity: 1, y: 0, rotateX: 0 },
    transition: (i: number, delay: number) => ({
      duration: 0.5,
      delay: delay + i * 0.035,
      ease: [0.15, 0.65, 0.3, 0.95],
    }),
  },
  fade: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: (i: number, delay: number) => ({
      duration: 0.6,
      delay: delay + i * 0.04,
      ease: [0.2, 0.65, 0.3, 0.9],
    }),
  },
  typewriter: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: (i: number, delay: number) => ({
      duration: 0.05,
      delay: delay + i * 0.06,
    }),
  },
};

export default function LetterAnimation({
  text,
  className = "",
  delay = 0,
  as: Tag = "h1",
  variant = "rotate",
}: LetterAnimationProps) {
  const v = variants[variant];

  return (
    <Tag className={className} aria-label={text}>
      {text.split("").map((letter, i) => (
        <motion.span
          key={`${letter}-${i}`}
          initial={v.initial}
          animate={v.animate}
          transition={v.transition(i, delay)}
          className="inline-block"
          style={{ perspective: variant === "rotate" ? "600px" : undefined }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </Tag>
  );
}
