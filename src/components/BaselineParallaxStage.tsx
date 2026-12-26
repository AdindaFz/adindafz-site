"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { OPS_LOOP_STEPS, WORK_ITEMS } from "@/data/portfolio";
import { WorkShowcase } from "@/components/WorkShowcase";
import { ServerDepthVisual } from "@/components/ServerDepthVisual";

const CHAPTERS = [
  {
    id: "ops-loop",
    label: "Ops loop",
    title: "Observe, diagnose, fix, document.",
    metric: "4 steps",
    metricLabel: "Continuous cycle",
    href: "/live/",
    cta: "How this site runs ↗",
  },
  ...WORK_ITEMS.map((item) => ({
    id: item.slug,
    label: `${item.category} · ${item.status}`,
    title: item.title,
    metric: item.metrics[0]?.value ?? "",
    metricLabel: item.metrics[0]?.label ?? "",
    href: `/work/${item.slug}/`,
    cta: "Case study ↗",
  })),
];

export function BaselineParallaxStage() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const mobileHeroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const [activeChapter, setActiveChapter] = useState(0);
  const [inDarkPhase, setInDarkPhase] = useState(false);
  const [opsIndex, setOpsIndex] = useState(0);
  const [maxTravel, setMaxTravel] = useState(2200);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current || !viewportRef.current) return;
      const overflow = Math.max(
        0,
        trackRef.current.scrollHeight - viewportRef.current.clientHeight
      );
      setMaxTravel(overflow);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Desktop scroll progress
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // Mobile & Tablet smooth scroll parallax progress
  const { scrollYProgress: mobileScroll } = useScroll({
    target: mobileHeroRef,
    offset: ["start start", "end start"],
  });
  const mobileHeadingY = useTransform(mobileScroll, [0, 1], prefersReduced ? [0, 0] : [0, -36]);
  const mobileCobaltY = useTransform(mobileScroll, [0, 1], prefersReduced ? [0, 0] : [18, -28]);
  const mobileLoopY = useTransform(mobileScroll, [0, 1], prefersReduced ? [0, 0] : [28, -22]);
  const mobileRingRotate = useTransform(mobileScroll, [0, 1], prefersReduced ? [0, 0] : [0, 95]);

  // Desktop Grid Morph: starts cleanly aligned at 50vw (matches Header 50/50 divider!) -> expands to 64vw
  const colRight = useTransform(scrollYProgress, [0, 0.22, 1], [50, 64, 64]);
  const rowTop = useTransform(scrollYProgress, [0, 0.22, 1], [36, 0, 0]);
  const gridCols = useTransform(colRight, (v) => `1fr 1px ${v}vw`);
  const gridRows = useTransform(rowTop, (v) => `${v}vh 1px 1fr`);

  const stageBg = useTransform(
    scrollYProgress,
    [0, 0.04, 0.2, 1],
    ["#f7f8fa", "#f7f8fa", "#07142b", "#07142b"]
  );
  const lineBg = useTransform(
    scrollYProgress,
    [0, 0.04, 0.2, 1],
    ["#d8dee9", "#d8dee9", "#1e355e", "#1e355e"]
  );

  // Explicit 3-Layer Depth Offsets (0.25x grid · 0.55x headline · 1.15x Cobalt tile)
  const bgGridY = useTransform(scrollYProgress, [0, 0.3], [0, -32]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15, 1], [1, 0, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.17, 1], [0, -64, -64]);
  const cobaltY = useTransform(scrollYProgress, [0, 0.16, 1], [0, -110, -110]);
  const cobaltOpacity = useTransform(scrollYProgress, [0, 0.14, 1], [1, 0, 0]);

  const trackY = useTransform(scrollYProgress, [0.2, 0.96], [0, -maxTravel]);
  const ringRotate = useTransform(scrollYProgress, [0, 0.42], [0, 220]);
  const innerParallaxY = useTransform(scrollYProgress, [0.2, 0.96], ["6%", "-10%"]);
  const progressWidth = useTransform(scrollYProgress, [0.2, 0.96], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setInDarkPhase(latest >= 0.15);
    if (latest < 0.28) {
      setActiveChapter(0);
      const sub = Math.min(3, Math.max(0, Math.floor(((latest - 0.04) / 0.24) * 4)));
      setOpsIndex(sub);
    } else {
      const workProgress = (latest - 0.28) / 0.68;
      const idx = Math.min(
        WORK_ITEMS.length,
        Math.max(1, 1 + Math.floor(workProgress * WORK_ITEMS.length))
      );
      setActiveChapter(idx);
    }
  });

  const activeOps = OPS_LOOP_STEPS[opsIndex];
  const currentChap = CHAPTERS[activeChapter] ?? CHAPTERS[0];

  const scrollToWork = () => {
    if (!runwayRef.current) return;
    const top = runwayRef.current.offsetTop + runwayRef.current.offsetHeight * 0.28;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <>
      {/* ==================== DESKTOP (>=1024px): PRECISION 50/50 ALIGNED VARIATION A ==================== */}
      <div
        ref={runwayRef}
        id="work"
        className="relative hidden lg:block h-[500vh]"
      >
        <motion.div
          style={{
            backgroundColor: stageBg,
            gridTemplateColumns: gridCols,
            gridTemplateRows: gridRows,
          }}
          className="sticky top-[69px] grid h-[calc(100vh-69px)] w-full overflow-hidden will-change-transform"
        >
          {/* LAYER 1 (z-0, 0.25x): Precision 4x3 symmetric hairline grid aligned to 25% / 50% / 75% */}
          {!prefersReduced && (
            <motion.div
              style={{ y: bgGridY, opacity: heroOpacity }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(203,213,225,0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgba(203,213,225,0.45)_1px,transparent_1px)] bg-[size:25%_33.333%]"
            />
          )}

          {/* LAYER 2 (z-10, 0.55x): Clean Hero Headline */}
          <motion.div
            style={{ opacity: heroOpacity, y: heroY }}
            className="relative z-10 col-span-3 row-start-1 flex items-end justify-between overflow-hidden px-12 pb-6 pt-6"
          >
            <h1 className="max-w-[16ch] text-[clamp(3rem,5.2vw,5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[#07142b]">
              Keeping servers reliable, and knowing what they serve.
            </h1>
            <p className="pb-1 font-mono text-sm text-[#52607a]">
              IT Officer · Yogyakarta (Flexible)
            </p>
          </motion.div>

          {/* Horizontal 1px Hairline */}
          <motion.div
            style={{ backgroundColor: lineBg }}
            className="z-20 col-span-3 row-start-2 h-px w-full"
            aria-hidden="true"
          />

          {/* Vertical 1px Hairline (exact 50vw match with Header!) */}
          <motion.div
            style={{ backgroundColor: lineBg }}
            className="z-20 col-start-2 row-start-3 h-full w-px"
            aria-hidden="true"
          />

          {/* BOTTOM-LEFT CELL */}
          <div className="relative z-10 col-start-1 row-start-3 flex flex-col justify-between overflow-hidden">
            {!inDarkPhase ? (
              <div className="relative grid h-full grid-cols-2 grid-rows-2">
                {/* Upper-left CTA cell */}
                <div className="col-span-2 flex flex-col justify-center px-12 py-6">
                  <p className="font-mono text-sm text-[#52607a]">
                    Ubuntu · Nginx · Docker · PostgreSQL · ERP / LMS
                  </p>
                  <div className="mt-5 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={scrollToWork}
                      data-cursor="SCROLL ↓"
                      className="group inline-flex items-center gap-1.5 bg-[#07142b] px-5 py-3 font-mono text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-[#2563eb]"
                    >
                      <span>See work</span>
                      <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </button>
                    <a
                      href="https://status.adindafz.my.id"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="STATUS ↗"
                      className="group inline-flex items-center gap-1.5 border border-[#0b1220] bg-white px-5 py-3 font-mono text-sm font-medium text-[#0b1220] transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#2563eb] hover:text-[#2563eb]"
                    >
                      <span>Live status</span>
                      <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>

                {/* Bottom-left clean focus cell (replaces noisy raw 4-number box!) */}
                <div className="flex flex-col justify-between border-t border-r border-[#d8dee9] px-12 py-7">
                  <span className="font-mono text-sm font-semibold text-[#07142b]">
                    Focus
                  </span>
                  <div className="font-mono text-sm text-[#52607a]">
                    <p className="font-medium text-[#07142b]">Self-hosted Linux</p>
                    <p className="mt-1">Business-aware ops</p>
                  </div>
                </div>

                {/* LAYER 3B (z-30, 1.15x): Approved Cobalt Tile snapped precisely to 25%..50% */}
                <motion.a
                  href="https://status.adindafz.my.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LIVE ↗"
                  style={{ y: prefersReduced ? 0 : cobaltY, opacity: cobaltOpacity }}
                  className="group flex flex-col justify-between bg-[#2563eb] p-7 text-white transition-colors duration-200 hover:bg-[#1d4ed8] will-change-transform"
                >
                  <div className="flex items-center justify-between font-mono text-sm font-semibold">
                    <span>adindafz.my.id</span>
                    <span className="inline-block transition-transform duration-150 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </div>
                  <div className="font-mono text-sm">
                    <p className="font-semibold">Ubuntu 24.04</p>
                    <p className="mt-1 text-[#dbeafe]">Nginx + TLS · UP</p>
                  </div>
                </motion.a>
              </div>
            ) : (
              /* Minimal Synced Dark-Blue Sidebar */
              <motion.div
                key={currentChap.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between px-12 py-10 text-[#f8fafc]"
              >
                <div className="pt-4">
                  <p className="font-mono text-sm text-[#60a5fa]">{currentChap.label}</p>
                  <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white">
                    {currentChap.title}
                  </h2>
                  <Link
                    href={currentChap.href}
                    className="mt-7 inline-block bg-white px-5 py-3 font-mono text-sm font-medium text-[#07142b] transition-colors duration-150 hover:bg-[#60a5fa]"
                  >
                    {currentChap.cta}
                  </Link>
                </div>

                <div className="border-t border-[#1e355e] pt-5">
                  <div className="flex items-baseline justify-between font-mono">
                    <div>
                      <p className="text-3xl font-semibold text-[#10b981] tabular-nums">
                        {currentChap.metric}
                      </p>
                      <p className="mt-0.5 text-sm text-[#94a3b8]">{currentChap.metricLabel}</p>
                    </div>
                    <span className="text-sm text-[#60a5fa] tabular-nums">
                      {activeChapter + 1} / {CHAPTERS.length}
                    </span>
                  </div>
                  <div className="mt-4 h-[2px] w-full bg-[#1e355e]">
                    <motion.div
                      style={{ width: progressWidth }}
                      className="h-full bg-[#60a5fa]"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* LAYER 3A (z-20, 1.0x): BOTTOM-RIGHT DARK BLUE MONOLITH */}
          <div
            ref={viewportRef}
            data-cursor="stage"
            className="relative z-20 col-start-3 row-start-3 h-full w-full overflow-hidden bg-[#07142b] text-[#f8fafc]"
          >
            <motion.div
              ref={trackRef}
              style={{ y: trackY }}
              className="will-change-transform px-10 pb-24 pt-8"
            >
              {/* CHAPTER 0: SPACED OPS LOOP + TRANSPARENT 3-LAYER SERVER STACK */}
              <div className="min-h-[76vh] border-b border-[#1e355e] pb-14">
                <div className="flex items-center justify-between font-mono text-sm">
                  <span className="text-[#60a5fa]">Ops loop</span>
                  <a
                    href="https://status.adindafz.my.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#10b981] transition-colors duration-150 hover:text-white"
                  >
                    status.adindafz.my.id ↗
                  </a>
                </div>

                {/* Spacious Ops Loop (zero text overlap between buttons and center label!) */}
                <div className="mt-6 grid grid-cols-[290px_1fr] items-center gap-8">
                  <div className="relative mx-auto flex h-[280px] w-[290px] items-center justify-center">
                    <motion.svg
                      style={{ rotate: prefersReduced ? 0 : ringRotate }}
                      viewBox="0 0 260 260"
                      className="h-[220px] w-[220px]"
                      aria-hidden="true"
                    >
                      <line x1="130" y1="14" x2="130" y2="246" stroke="#13294e" strokeWidth="1" />
                      <line x1="14" y1="130" x2="246" y2="130" stroke="#13294e" strokeWidth="1" />
                      <circle cx="130" cy="130" r="102" fill="none" stroke="#1e355e" strokeWidth="1.5" strokeDasharray="6 6" />
                      <circle cx="130" cy="130" r="60" fill="#0c1e3c" fillOpacity="0.65" stroke="#2563eb" strokeWidth="1.5" />
                    </motion.svg>

                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center font-mono">
                      <span className="text-sm font-semibold text-[#60a5fa] tabular-nums">
                        {activeOps.step} / 4
                      </span>
                    </div>

                    {[
                      { idx: 0, pos: "top-0 left-1/2 -translate-x-1/2" },
                      { idx: 1, pos: "right-0 top-1/2 -translate-y-1/2" },
                      { idx: 2, pos: "bottom-0 left-1/2 -translate-x-1/2" },
                      { idx: 3, pos: "left-0 top-1/2 -translate-y-1/2" },
                    ].map(({ idx, pos }) => {
                      const st = OPS_LOOP_STEPS[idx];
                      const selected = idx === opsIndex;
                      return (
                        <button
                          key={st.title}
                          type="button"
                          data-cursor={`STEP ${st.step}`}
                          onMouseEnter={() => setOpsIndex(idx)}
                          onClick={() => setOpsIndex(idx)}
                          className={`absolute ${pos} border px-2.5 py-1 font-mono text-sm transition-[background-color,border-color,color,transform] duration-150 hover:scale-105 ${
                            selected
                              ? "border-[#60a5fa] bg-[#2563eb] text-white"
                              : "border-[#27406b] bg-[#0a0d14] text-[#cbd5e1] hover:border-[#60a5fa] hover:text-white"
                          }`}
                        >
                          {st.title}
                        </button>
                      );
                    })}
                  </div>

                  {/* Human-friendly status box (no raw localhost:3001!) */}
                  <div className="border border-[#1e355e] bg-[#0a0d14] p-5 font-mono text-sm">
                    <p className="font-semibold text-[#60a5fa]">
                      {activeOps.step}. {activeOps.title}
                    </p>
                    <p className="mt-2 font-sans text-base text-[#f8fafc]">{activeOps.summary}</p>
                    <p className="mt-4 border-t border-[#1e355e] pt-3 text-[#10b981]">
                      {activeOps.output}
                    </p>
                  </div>
                </div>

                {/* Step 2 Transparent 3-Layer Architectural SVG */}
                <div className="mt-10 border-t border-[#1e355e] pt-8">
                  <div className="flex items-center justify-between font-mono text-sm">
                    <span className="text-[#60a5fa]">3-layer architecture</span>
                    <span className="text-[#94a3b8]">Scroll separates each layer</span>
                  </div>
                  <div className="mt-4">
                    <ServerDepthVisual />
                  </div>
                </div>
              </div>

              {/* CHAPTERS 1..5: VISUAL FLOWS + CONTEXTUAL METRICS */}
              <div className="divide-y divide-[#1e355e]">
                {WORK_ITEMS.map((item) => (
                  <article key={item.slug} className="py-14">
                    <div className="flex items-baseline justify-between font-mono text-sm">
                      <span className="text-[#60a5fa]">{item.category}</span>
                      <span className="text-[#94a3b8]">{item.status}</span>
                    </div>

                    <h3 className="mt-2.5 text-3xl font-bold tracking-tight text-white">
                      <Link
                        href={`/work/${item.slug}/`}
                        className="transition-colors duration-150 hover:text-[#60a5fa]"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <div className="relative mt-5 h-[200px] overflow-hidden border border-[#1e355e] bg-[#0a0d14]">
                      <motion.div
                        style={{ y: prefersReduced ? 0 : innerParallaxY }}
                        className="absolute inset-x-0 -top-[13%] flex h-[126%] flex-col justify-center px-8 will-change-transform"
                      >
                        <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
                          {item.flow.map((node, i) => (
                            <div key={node} className="group/node flex items-center gap-3">
                              <span
                                data-cursor="NODE"
                                className="border border-[#2563eb] bg-[#0c1e3c] px-3.5 py-2 text-[#f8fafc] transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#93c5fd] hover:bg-[#13294e]"
                              >
                                {node}
                              </span>
                              {i < item.flow.length - 1 && (
                                <span
                                  className="inline-block text-[#60a5fa] transition-transform duration-150 group-hover/node:translate-x-0.5"
                                  aria-hidden="true"
                                >
                                  →
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                        <p className="mt-4 font-mono text-sm text-[#94a3b8]">
                          {item.stack.join(" · ")}
                        </p>
                      </motion.div>
                    </div>

                    <div className="mt-5 flex items-end justify-between gap-6">
                      <div className="flex flex-wrap gap-8 font-mono">
                        {item.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="text-2xl font-semibold text-[#10b981] tabular-nums">
                              {m.value}
                            </p>
                            <p className="text-sm text-[#94a3b8]">{m.label}</p>
                          </div>
                        ))}
                      </div>

                      <Link
                        href={`/work/${item.slug}/`}
                        className="font-mono text-sm font-medium text-white underline underline-offset-4 transition-colors duration-150 hover:text-[#60a5fa]"
                      >
                        Open ↗
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#07142b]"
            />
          </div>
        </motion.div>
      </div>

      {/* ==================== TABLET (768–1023px) & MOBILE (<768px): REAL SMOOTH PARALLAX ==================== */}
      <div className="lg:hidden">
        <section
          ref={mobileHeroRef}
          className="relative overflow-hidden border-b border-[#d8dee9] bg-[#f7f8fa]"
        >
          {/* Subtle symmetric background grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(203,213,225,0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgba(203,213,225,0.45)_1px,transparent_1px)] bg-[size:50%_25%]"
          />

          {/* Layer 2 — Parallax Headline */}
          <motion.div
            style={{ y: mobileHeadingY }}
            className="relative z-10 border-b border-[#d8dee9] px-6 pb-8 pt-10 will-change-transform md:px-10"
          >
            <h1 className="text-[2.4rem] font-bold leading-[0.98] tracking-[-0.04em] text-[#07142b] md:text-5xl">
              Keeping servers reliable, and knowing what they serve.
            </h1>
            <p className="mt-4 font-mono text-sm text-[#52607a]">
              IT Officer · Yogyakarta (Flexible)
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#mobile-work"
                className="bg-[#07142b] px-5 py-3 font-mono text-sm font-medium text-white"
              >
                See work ↗
              </a>
              <a
                href="https://status.adindafz.my.id"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#0b1220] bg-white px-5 py-3 font-mono text-sm font-medium text-[#0b1220]"
              >
                Live status ↗
              </a>
            </div>
          </motion.div>

          {/* Layer 3 — Parallax Interactive Blocks (Tablet 2-col / Mobile stacked) */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2">
            {/* Dark Blue Ops Loop + 3-Layer Transparent SVG */}
            <motion.div
              style={{ y: mobileLoopY }}
              className="bg-[#07142b] p-6 text-[#f8fafc] will-change-transform md:order-2 md:p-8"
            >
              <div className="flex items-center justify-between font-mono text-sm">
                <span className="text-[#60a5fa]">Ops loop</span>
                <motion.span
                  style={{ rotate: mobileRingRotate }}
                  className="inline-block text-[#60a5fa]"
                  aria-hidden="true"
                >
                  ↻
                </motion.span>
              </div>

              <div className="mt-3">
                <ServerDepthVisual compact />
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2">
                {OPS_LOOP_STEPS.map((st, idx) => (
                  <button
                    key={st.title}
                    type="button"
                    onClick={() => setOpsIndex(idx)}
                    className={`min-h-[44px] border px-3 py-2 text-left font-mono text-sm transition-colors duration-150 ${
                      idx === opsIndex
                        ? "border-[#60a5fa] bg-[#2563eb] text-white"
                        : "border-[#1e355e] bg-[#0a0d14] text-[#cbd5e1]"
                    }`}
                  >
                    {st.step}. {st.title}
                  </button>
                ))}
              </div>
              <div className="mt-3 border border-[#1e355e] bg-[#0a0d14] p-4 text-sm">
                <p className="text-[#f8fafc]">{activeOps.summary}</p>
                <p className="mt-2 font-mono text-[#10b981]">{activeOps.output}</p>
              </div>
            </motion.div>

            {/* Cobalt + Focus 2-Cell Parallax Strip */}
            <motion.div
              style={{ y: mobileCobaltY }}
              className="grid grid-cols-2 will-change-transform md:order-1"
            >
              <div className="flex flex-col justify-between bg-[#2563eb] p-6 text-white">
                <span className="font-mono text-sm font-semibold">adindafz.my.id</span>
                <div className="mt-6 font-mono text-sm">
                  <p className="font-semibold">Ubuntu 24.04</p>
                  <p className="text-[#dbeafe]">Nginx + TLS · UP</p>
                </div>
              </div>
              <div className="flex flex-col justify-between bg-[#0a0d14] p-6 text-[#f8fafc]">
                <span className="font-mono text-sm font-semibold text-[#60a5fa]">Focus</span>
                <div className="mt-6 font-mono text-sm">
                  <p className="text-white">Self-hosted Linux</p>
                  <p className="text-[#94a3b8]">Business-aware ops</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <div id="mobile-work">
          <WorkShowcase />
        </div>
      </div>
    </>
  );
}
