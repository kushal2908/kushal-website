"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

interface CountUpProps {
  from?: number;
  to: number;
  label: string;
  suffix?: string;
  className?: string;
  delay?: number;
}

export default function CountUp({
  from = 0,
  to,
  label,
  suffix = "",
  className = "",
  delay = 0,
}: CountUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(from);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (isInView && !hasStarted.current) {
      hasStarted.current = true;
      const steps = 40;
      const step = Math.max(1, Math.floor((to - from) / steps));
      let current = from;
      const timer = setInterval(() => {
        current += step;
        if (current >= to) {
          setCount(to);
          clearInterval(timer);
        } else {
          setCount(current);
        }
      }, 30);
      return () => clearInterval(timer);
    }
  }, [isInView, from, to]);

  return (
    <div ref={ref} className={className}>
      <motion.span
        className="block text-3xl sm:text-4xl font-bold tracking-tight text-white/80"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay }}
      >
        {count}{suffix}
      </motion.span>
      <motion.span
        className="block text-[10px] tracking-[0.2em] uppercase text-white/25 mt-1.5"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: delay + 0.2 }}
      >
        {label}
      </motion.span>
    </div>
  );
}
