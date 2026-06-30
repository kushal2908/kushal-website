"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ReactLenis } from "lenis/react";
import Header from "./header";
import Footer from "./footer";

export default function AppLayout({
  children,
}: {
  children?: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <ReactLenis
      root
      options={{
        duration: 1.0,
        easing: (t: number) => Math.min(1, 1 - Math.pow(1 - t, 3)),
        orientation: "vertical",
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      }}
    >
      <main className="relative flex min-h-screen flex-col bg-black grain selection:bg-accent/30 selection:text-white">
        <Header />
        <div className="flex-1 pt-16 relative z-10">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.97, filter: "blur(4px)" }}
              transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
        <Footer />
      </main>
    </ReactLenis>
  );
}
