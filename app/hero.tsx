"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import LetterAnimation from "@/component/ui/letter-animation";

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (rect) setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      className="absolute inset-0 overflow-hidden"
    >
      <motion.div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-[60vw] aspect-square rounded-full bg-accent/4 blur-[120px]"
        animate={{ left: pos.x, top: pos.y }}
        transition={{ type: "spring", stiffness: 100, damping: 30, mass: 0.5 }}
      />
    </div>
  );
}

function MagneticLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  return (
    <Link
      ref={ref}
      href={href}
      onPointerMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (rect) {
          const dx = e.clientX - rect.left - rect.width / 2;
          const dy = e.clientY - rect.top - rect.height / 2;
          setOffset({ x: dx * 0.15, y: dy * 0.15 });
        }
      }}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      className="relative inline-block"
    >
      <motion.span
        className="inline-block border border-white/10 rounded-full px-8 py-3.5 text-sm font-medium text-white/60 tracking-wide transition-colors duration-300 hover:border-accent/30 hover:text-accent"
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        {children}
      </motion.span>
    </Link>
  );
}

function RoleBadge() {
  return (
    <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2">
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.8, ease: [0.22, 0.61, 0.36, 1] }}
        className="flex items-center gap-3 origin-right"
        style={{ writingMode: "vertical-rl" }}
      >
        <span className="w-px h-12 bg-white/10" />
        <span className="text-[9px] tracking-[0.3em] uppercase text-white/30">
          Software Engineer
        </span>
        <span className="w-px h-12 bg-white/10" />
      </motion.div>
    </div>
  );
}

function ScrollLine() {
  return (
    <motion.div
      className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.5, duration: 1 }}
    >
      <span className="text-[8px] tracking-[0.3em] uppercase text-white/15">
        Scroll
      </span>
      <motion.div
        className="h-10 w-[1px] bg-gradient-to-b from-white/30 to-transparent"
        animate={{ scaleY: [1, 0.4, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col items-start justify-center px-8 lg:px-16 overflow-hidden">
      <CursorGlow />
      <RoleBadge />
      <ScrollLine />

      <div className="relative z-10 max-w-[1100px] w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4"
        >
          <span className="text-[10px] tracking-[0.25em] uppercase text-white/20 font-mono">
            01 &mdash; introduction
          </span>
        </motion.div>

        <div className="overflow-hidden">
          <LetterAnimation
            text="Sarder Safa"
            className="text-[clamp(3rem,12vw,9rem)] font-bold leading-[0.9] tracking-tight text-white"
            delay={0.4}
            variant="rotate"
          />
        </div>
        <div className="overflow-hidden mt-1 sm:mt-2">
          <LetterAnimation
            text="Bin Salam"
            className="text-[clamp(3rem,12vw,9rem)] font-bold leading-[0.9] tracking-tight text-gradient"
            delay={1.0}
            variant="rotate"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
        >
          <MagneticLink href="/about">About Me</MagneticLink>
          <MagneticLink href="/contact">Contact</MagneticLink>
        </motion.div>
      </div>
    </section>
  );
}
