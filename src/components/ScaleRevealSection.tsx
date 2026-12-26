"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export function ScaleRevealSection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 25%"],
  });

  // Baseline.agency exit scale-up curtain: rises from 0.88 -> 1.0 full width
  const scale = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [40, 0]);

  return (
    <div ref={ref} className="relative z-10 bg-[#07142b] pt-6">
      <motion.div
        style={{ scale, y }}
        className="origin-top bg-white shadow-2xl will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
