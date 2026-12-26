"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  // Baseline.agency curtain-reveal footer: translateY + clip-path inset scrub
  const innerY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-90, 0]);
  const clipInset = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] : ["inset(22% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-[#1e355e] bg-[#07142b] text-[#f8fafc]"
    >
      <motion.div
        style={{ y: innerY, clipPath: clipInset }}
        className="mx-auto max-w-[1440px] px-6 py-16 will-change-transform lg:px-12"
      >
        <div className="grid grid-cols-1 gap-10 border-b border-[#1e355e] pb-14 lg:grid-cols-3 lg:gap-0">
          <div className="lg:border-r lg:border-[#1e355e] lg:pr-10">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-white">
              Let&apos;s keep things running.
            </h2>
            <p className="mt-3 text-sm text-[#94a3b8]">
              Yogyakarta, Indonesia (Flexible for remote or relocation).
            </p>
            <a
              href="mailto:adindafahma99@gmail.com"
              className="mt-6 inline-block bg-white px-5 py-3 font-mono text-sm font-medium text-[#07142b] transition-colors duration-150 hover:bg-[#60a5fa] hover:text-[#07142b]"
            >
              adindafahma99@gmail.com ↗
            </a>
          </div>

          <div className="lg:border-r lg:border-[#1e355e] lg:px-10">
            <p className="font-mono text-sm font-semibold text-[#60a5fa]">Navigation</p>
            <div className="mt-4 flex flex-col gap-2.5 font-mono text-sm text-[#cbd5e1]">
              <Link href="/#work" className="w-fit transition-colors duration-150 hover:text-white">
                Selected work
              </Link>
              <Link href="/notes/" className="w-fit transition-colors duration-150 hover:text-white">
                Runbook notes
              </Link>
              <Link href="/live/" className="w-fit transition-colors duration-150 hover:text-white">
                Live VPS status
              </Link>
              <Link href="/about/" className="w-fit transition-colors duration-150 hover:text-white">
                About and certifications
              </Link>
              <a
                href="https://www.linkedin.com/in/adinda-f-33a48a249/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit transition-colors duration-150 hover:text-white"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="lg:pl-10">
            <p className="font-mono text-sm font-semibold text-[#60a5fa]">Hosting</p>
            <p className="mt-4 font-mono text-sm text-[#10b981]">
              Monitored at status.adindafz.my.id
            </p>
            <p className="mt-2 text-sm text-[#94a3b8]">
              Static Next.js build served by Nginx on Ubuntu 24.04 LTS with Let&apos;s Encrypt TLS and Uptime Kuma v2.
            </p>
            <a
              href="https://status.adindafz.my.id"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-mono text-sm text-[#f8fafc] underline underline-offset-4 transition-colors duration-150 hover:text-[#60a5fa]"
            >
              Open public status page ↗
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-10 sm:flex-row sm:items-end">
          <p className="font-mono text-4xl font-bold tracking-tight text-[#162d54] sm:text-6xl">
            Adinda Fahmawati Jais
          </p>
          <p className="font-mono text-sm text-[#94a3b8]">
            © 2026 adindafz.my.id
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
