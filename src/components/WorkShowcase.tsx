"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { WORK_ITEMS, type WorkItem } from "@/data/portfolio";
import { ScrollFlowMotion } from "@/components/ScrollFlowMotion";

const CATEGORIES = ["All", "Infrastructure", "Business context", "Tooling"] as const;

function ParallaxFlowCard({ item }: { item: WorkItem }) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={runwayRef}
      className="relative h-[210vh] border-b border-[#1e355e] last:border-b-0"
    >
      <article className="sticky top-[67px] flex min-h-[calc(100svh-67px)] flex-col justify-center py-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs sm:text-sm">
          <span className="text-[#60a5fa]">{item.category}</span>
          <span className="text-[#94a3b8]">{item.status}</span>
        </div>

        <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">
          <Link
            href={`/work/${item.slug}/`}
            className="transition-colors duration-150 hover:text-[#60a5fa]"
          >
            {item.title}
          </Link>
        </h3>

        {/* Pinned video stays in place while scroll scrubs 0% -> 100% */}
        <div className="mt-4">
          <ScrollFlowMotion item={item} externalProgress={scrollYProgress} />
        </div>

        {/* Verified numbers + direct link */}
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-wrap gap-6">
            {item.metrics.map((m) => (
              <div key={m.label}>
                <p className="font-mono text-xl font-semibold text-[#10b981] tabular-nums sm:text-2xl">
                  {m.value}
                </p>
                <p className="font-mono text-xs text-[#94a3b8]">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#2563eb] bg-[#0c1e3c] px-3 py-1.5 font-mono text-xs font-medium text-[#60a5fa] transition-colors duration-150 hover:bg-[#2563eb] hover:text-white sm:text-sm"
              >
                {item.liveLabel ?? "Open live ↗"}
              </a>
            )}
            <Link
              href={`/work/${item.slug}/`}
              className="font-mono text-xs font-medium text-white underline underline-offset-4 transition-colors duration-150 hover:text-[#60a5fa] sm:text-sm"
            >
              Read case study ↗
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}

export function WorkShowcase() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "center 40%"],
  });
  const revealOpacity = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [0.35, 1]);

  const visibleItems =
    filter === "All"
      ? WORK_ITEMS
      : WORK_ITEMS.filter((item) => item.category === filter);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="border-b border-[#1e355e] bg-[#07142b] text-[#f8fafc]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[38%_62%]">
        {/* Left 38% Sticky Editorial Rail */}
        <div className="border-b border-[#1e355e] px-6 py-14 lg:border-r lg:border-b-0 lg:px-12 lg:py-20">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-white">
              Selected work
            </h2>

            <p className="mt-5 text-[1.75rem] leading-snug font-semibold tracking-tight text-white">
              I manage Linux servers and reverse proxies,
            </p>
            <motion.p
              style={{ opacity: revealOpacity }}
              className="mt-1 text-[1.75rem] leading-snug font-semibold tracking-tight text-[#cbd5e1]"
            >
              with full context of the ERP and LMS they serve.
            </motion.p>

            {/* Non-button slash-separated filter tabs (baseline.agency style) */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="mt-8 flex flex-wrap items-center gap-x-1.5 gap-y-2 border-y border-[#1e355e] py-4 font-mono text-[0.8125rem]"
            >
              {CATEGORIES.map((cat, idx) => {
                const active = filter === cat;
                return (
                  <span key={cat} className="flex items-center gap-2">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(cat)}
                      className={`transition-colors duration-150 ${
                        active
                          ? "font-semibold text-[#60a5fa] underline underline-offset-4"
                          : "text-[#94a3b8] hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                    {idx < CATEGORIES.length - 1 && (
                      <span className="text-[#334e7a]" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 62% Scrolling Project Stack */}
        <div className="px-6 py-14 lg:px-12 lg:py-20">
          {visibleItems.map((item) => (
            <ParallaxFlowCard key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
