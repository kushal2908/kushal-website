"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  staggerDelay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
}

const dirMap: Record<string, Record<string, number>> = {
  up: { y: 30 },
  down: { y: -30 },
  left: { x: 30 },
  right: { x: -30 },
  none: {},
};

export default function Stagger({
  children,
  className = "",
  delay = 0,
  staggerDelay = 0.08,
  direction = "up",
  distance = 30,
}: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const items = Array.isArray(children) ? children : [children];

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={{
          visible: {
            transition: { staggerChildren: staggerDelay, delayChildren: delay },
          },
          hidden: {},
        }}
      >
        {items.map((child, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, ...dirMap[direction], y: direction === "none" ? 0 : distance },
              visible: {
                opacity: 1,
                x: 0,
                y: 0,
                transition: { duration: 0.5, ease: [0.22, 0.61, 0.36, 1] },
              },
            }}
          >
            {child}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
