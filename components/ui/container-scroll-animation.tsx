"use client";

// Started as Container Scroll Animation by @manuarora700 (21st.dev). It is now a full screen photo that moves slower than the page.
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/** A screen-high picture with its content on top. Scrolling away, the photo lags behind and grows a little. */
export function ContainerScroll({ photo, children }: { photo: React.ReactNode; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, (p) => (still ? "0%" : `${p * 24}%`));
  const scale = useTransform(scrollYProgress, (p) => (still ? 1 : 1 + p * 0.1));

  return (
    <div ref={ref} className="relative isolate flex h-svh min-h-[36rem] flex-col overflow-hidden bg-black text-white">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-20">{photo}</motion.div>
      {children}
    </div>
  );
}
