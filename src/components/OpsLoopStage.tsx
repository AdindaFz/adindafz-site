"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { OPS_LOOP_STEPS } from "@/data/portfolio";

export function OpsLoopStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Calibrated subtle GPU parallax transforms on the orbital ring & artifact panel
  const ringRotate = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-12, 18]);
  const ringY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [24, -24]);
  const artifactY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [18, -18]);

  const active = OPS_LOOP_STEPS[activeIndex];

  return (
    <section
      ref={containerRef}
      aria-label="Operational workflow loop"
      className="border-y border-[#1e355e] bg-[#07142b] text-[#f8fafc]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[38%_62%]">
        {/* Left 38% Step Selector (genuine 4-step sequence) */}
        <div className="flex flex-col justify-between border-b border-[#1e355e] px-6 py-12 lg:border-r lg:border-b-0 lg:px-12 lg:py-16">
          <div>
            <h2 className="text-[1.75rem] font-bold tracking-tight text-white">
              How systems stay predictable
            </h2>
            <p className="mt-3 text-base text-[#94a3b8]">
              Select any step in the operational loop to inspect the actual command and log output behind it.
            </p>

            <div role="tablist" aria-label="Operations loop steps" className="mt-8 border-t border-[#1e355e]">
              {OPS_LOOP_STEPS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex w-full items-center justify-between border-b border-[#1e355e] py-4 text-left transition-colors duration-150 ${
                      isSelected
                        ? "bg-[#0c1e3c] px-4 text-white"
                        : "px-2 text-[#94a3b8] hover:text-white"
                    }`}
                  >
                    <span className="font-mono text-sm font-medium tabular-nums">
                      {item.step}. {item.title}
                    </span>
                    <span
                      className={`font-mono text-sm ${
                        isSelected ? "text-[#60a5fa]" : "text-[#4e658a]"
                      }`}
                    >
                      {isSelected ? "Active" : "Inspect"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-4 font-mono text-sm text-[#10b981]">
            <a
              href="https://status.adindafz.my.id"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-white"
            >
              status.adindafz.my.id ↗
            </a>
          </div>
        </div>

        {/* Right 62% Parallax Orbital Loop + Real Terminal Artifact */}
        <div className="relative overflow-hidden px-6 py-12 lg:px-12 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-[1fr_1.1fr]">
            {/* Orbital SVG Ring with subtle scroll parallax */}
            <motion.div
              style={{ y: ringY }}
              className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center"
            >
              <motion.svg
                style={{ rotate: ringRotate }}
                viewBox="0 0 320 320"
                className="h-full w-full"
                aria-hidden="true"
              >
                <line x1="160" y1="16" x2="160" y2="304" stroke="#13294e" strokeWidth="1" />
                <line x1="16" y1="160" x2="304" y2="160" stroke="#13294e" strokeWidth="1" />
                <circle
                  cx="160"
                  cy="160"
                  r="128"
                  fill="none"
                  stroke="#1e355e"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="160"
                  cy="160"
                  r="88"
                  fill="#0c1e3c"
                  fillOpacity="0.55"
                  stroke="#2563eb"
                  strokeWidth="1.5"
                />
              </motion.svg>

              {/* Center label */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-sm font-semibold text-[#60a5fa]">
                  Ops loop
                </span>
                <span className="mt-1 font-mono text-sm text-[#f8fafc] tabular-nums">
                  Step {active.step} of 4
                </span>
              </div>

              {/* 4 clickable orbital nodes */}
              {[
                { idx: 0, pos: "top-1 left-1/2 -translate-x-1/2" },
                { idx: 1, pos: "right-0 top-1/2 -translate-y-1/2" },
                { idx: 2, pos: "bottom-1 left-1/2 -translate-x-1/2" },
                { idx: 3, pos: "left-0 top-1/2 -translate-y-1/2" },
              ].map(({ idx, pos }) => {
                const step = OPS_LOOP_STEPS[idx];
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`absolute ${pos} border px-3 py-1.5 font-mono text-sm font-medium transition-[background-color,border-color,color] duration-150 ${
                      isSelected
                        ? "border-[#60a5fa] bg-[#2563eb] text-white"
                        : "border-[#27406b] bg-[#0a0d14] text-[#cbd5e1] hover:border-[#60a5fa]"
                    }`}
                  >
                    {step.title}
                  </button>
                );
              })}
            </motion.div>

            {/* Right Terminal Artifact Panel */}
            <motion.div
              style={{ y: artifactY }}
              role="tabpanel"
              className="border border-[#1e355e] bg-[#0a0d14] p-6"
            >
              <p className="font-mono text-sm font-semibold text-[#60a5fa]">
                {active.step}. {active.title}
              </p>
              <p className="mt-2 text-base text-[#f8fafc]">{active.summary}</p>

              <div className="mt-5 border-t border-[#1e355e] pt-4 font-mono text-sm">
                <p className="text-[#10b981] break-all">$ {active.command}</p>
                <pre className="mt-3 whitespace-pre-wrap text-[#cbd5e1] leading-relaxed">
                  {active.output}
                </pre>
              </div>

              <p className="mt-4 border-t border-[#1e355e] pt-4 text-sm text-[#94a3b8]">
                {active.note}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
