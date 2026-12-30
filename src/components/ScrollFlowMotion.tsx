"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { WorkItem } from "@/data/portfolio";

interface FlowMeta {
  packets: string[];
  captions: string[];
}

const FLOW_META: Record<string, FlowMeta> = {
  "vps-blueprint": {
    packets: ["DNS A", "TLS :443", "HSTS + 429", "SHA256 OK"],
    captions: [
      "SumoPod DNS resolves adindafz.my.id to hardened VPS",
      "UFW allows only 22, 80, 443 · Fail2ban guards SSH",
      "Nginx terminates TLS, enforces 5 security headers & rate limit",
      "Serves static portfolio + Uptime Kuma :3001 + daily cron backup",
    ],
  },
  "incident-notes": {
    packets: ["access.log", "RULE-02", "SQLite", "Telegram"],
    captions: [
      "Collector tails Nginx logs (IP-masked) + Docker health every 30s",
      "5 deterministic rules catch 5xx, 404 spikes, 429, down containers",
      "Records OPEN → INVESTIGATING → RESOLVED with anti-flapping",
      "Dispatches Telegram alert & updates live /radar/ dashboard",
    ],
  },
  "erp-lms-infra": {
    packets: ["Edge CDN", "HTTPS Proxy", "Next.js", "PG + SES"],
    captions: [
      "Cloudflare caches static assets and shields origin server IP",
      "Nginx reverse proxy routes traffic cleanly to internal web apps",
      "Hosts internal ERP; supports LMS QA/QC & feature coordination",
      "Private PostgreSQL database + AWS SES transactional email",
    ],
  },
  "business-context": {
    packets: ["287p SRS", "4-Role RBAC", "Postgres", "UAT Pass"],
    captions: [
      "Translate business workflows into clear functional specs first",
      "Map Public, Mentee, Coach & Admin permissions before coding",
      "Migrate spreadsheet processes into structured PostgreSQL tables",
      "Verify 90+ UAT scenarios before shipping to production",
    ],
  },
  "scheduled-workflows": {
    packets: ["Queue", "SERPER", "6 Stages", "G-Docs"],
    captions: [
      "Scheduled trigger reads daily topics from Google Sheets",
      "SERPER gathers live search context across 11 web domains",
      "Modular sub-workflows map keywords, draft sections & run SEO audit",
      "Delivers clean structured drafts directly to Google Docs",
    ],
  },
};

interface ScrollFlowMotionProps {
  item: WorkItem;
  /** Optional external 0..1 MotionValue (used by Desktop pinned runway) */
  externalProgress?: MotionValue<number>;
  /** True when this project is currently active on stage */
  isActive?: boolean;
}

export function ScrollFlowMotion({
  item,
  externalProgress,
  isActive = true,
}: ScrollFlowMotionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [timecode, setTimecode] = useState("00:00");

  // Scroll-scrubbed MP4 playback: advances & rewinds smoothly ONLY with user scroll
  const targetRatioRef = useRef(0);

  // Local viewport scroll progress (used on Mobile/Tablet & fallback)
  const { scrollYProgress: localScroll } = useScroll({
    target: containerRef,
    offset: ["start 88%", "end 28%"],
  });

  // Auto-play progress (when user clicks ▶ Play)
  const playProgress = useMotionValue(0);

  // Unified 0..1 driver
  const scrollDriver = externalProgress ?? localScroll;
  const activeDriver = isPlaying ? playProgress : scrollDriver;

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !item.videoSrc) return;
    vid.pause();
    targetRatioRef.current = Math.min(1, Math.max(0, activeDriver.get()));

    const snapToTarget = () => {
      if (
        vid.readyState >= 1 &&
        !vid.seeking &&
        Number.isFinite(vid.duration) &&
        vid.duration > 0
      ) {
        const usable = Math.max(0.1, vid.duration - 0.05);
        const targetTime = Math.min(usable, Math.max(0.02, targetRatioRef.current * usable));
        if (Math.abs(targetTime - vid.currentTime) > 0.03) {
          vid.currentTime = targetTime;
        }
      }
    };

    vid.addEventListener("loadeddata", snapToTarget);
    vid.addEventListener("canplay", snapToTarget);
    vid.addEventListener("seeked", snapToTarget);

    if (isActive && vid.readyState === 0) {
      vid.load();
    }

    let raf = 0;
    const syncFrame = () => {
      targetRatioRef.current = Math.min(1, Math.max(0, activeDriver.get()));
      snapToTarget();
      raf = requestAnimationFrame(syncFrame);
    };
    raf = requestAnimationFrame(syncFrame);
    return () => {
      cancelAnimationFrame(raf);
      vid.removeEventListener("loadeddata", snapToTarget);
      vid.removeEventListener("canplay", snapToTarget);
      vid.removeEventListener("seeked", snapToTarget);
    };
  }, [item.videoSrc, activeDriver, isActive]);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    const start = performance.now();
    const duration = 4200; // 4.2s smooth loop
    const tick = (now: number) => {
      const p = ((now - start) % duration) / duration;
      playProgress.set(p);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, playProgress]);

  const nodes = item.flow.slice(0, 4);
  const meta = FLOW_META[item.slug] ?? {
    packets: nodes.map((_, i) => `Step ${i + 1}`),
    captions: nodes.map((n) => `Processing ${n}`),
  };

  useMotionValueEvent(activeDriver, "change", (v) => {
    const clamped = Math.min(1, Math.max(0, v));
    targetRatioRef.current = clamped;
    const idx = Math.min(nodes.length - 1, Math.floor(clamped * nodes.length));
    setActiveStep(idx);
    const secs = (clamped * 4).toFixed(1).padStart(4, "0");
    setTimecode(`00:0${secs.slice(0, 1)}.${secs.slice(2, 3)}`);
  });

  // Continuous SVG track + flying packet transforms (viewBox 0..640)
  const lineScaleX = useTransform(activeDriver, [0, 1], prefersReduced ? [1, 1] : [0.06, 1]);
  const packetX = useTransform(activeDriver, [0, 1], prefersReduced ? [556, 556] : [84, 556]);
  const barWidth = useTransform(activeDriver, [0, 1], ["0%", "100%"]);

  const nodeXs = [84, 241, 399, 556];

  // Baseline.agency-style full-bleed 16:9 scroll-scrubbed MP4 showreel
  if (item.videoSrc) {
    const targetHref = item.liveUrl ?? `/work/${item.slug}/`;
    const isExternal = Boolean(item.liveUrl);
    return (
      <div
        ref={containerRef}
        data-cursor="SCROLL ↕"
        className="group relative overflow-hidden border border-[#1e355e] bg-[#0a0d14]"
      >
        <div className="relative aspect-video w-full overflow-hidden">
          <video
            ref={videoRef}
            src={item.videoSrc}
            muted
            playsInline
            preload="auto"
            className="h-full w-full object-cover"
          />
          <a
            href={targetHref}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            aria-label={`Open ${item.title}`}
            className="absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#07142b] font-mono text-base text-white shadow-lg transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#2563eb]"
          >
            ↗
          </a>
        </div>
        <div className="border-t border-[#1e355e] bg-[#0a0d14] px-4 py-2.5 font-mono text-[11px] text-[#94a3b8]">
          <span>{item.stack.join(" · ")}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-cursor="SCRUB ↕"
      className="relative overflow-hidden border border-[#1e355e] bg-[#0a0d14] p-4 sm:p-5"
    >
      {/* Subtle blueprint grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 bg-[linear-gradient(to_right,rgba(37,99,235,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.16)_1px,transparent_1px)] bg-[size:28px_28px]"
      />

      {/* Video-player style top HUD */}
      <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[11px] text-[#94a3b8]">
        <div className="flex items-center gap-2">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              isPlaying ? "bg-[#10b981] animate-pulse" : "bg-[#60a5fa]"
            }`}
          />
          <span className="uppercase tracking-wider text-[#60a5fa]">
            {isPlaying ? "Auto-play" : "Scroll-linked flow"}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="tabular-nums text-[#cbd5e1]">{timecode} / 00:04.0</span>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="border border-[#1e355e] bg-[#07142b] px-2 py-0.5 text-[11px] text-[#f8fafc] transition-colors hover:border-[#60a5fa] hover:text-[#60a5fa]"
          >
            {isPlaying ? "❚❚ Pause" : "▶ Play"}
          </button>
        </div>
      </div>

      {/* Animated SVG Architecture Track (crisp vector at any resolution) */}
      <div className="relative z-10 mt-3 w-full">
        <svg
          viewBox="0 0 640 122"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label={`Animated communication flow for ${item.title}`}
        >
          {/* Base dim rail */}
          <line
            x1="84"
            y1="54"
            x2="556"
            y2="54"
            stroke="#1e355e"
            strokeWidth="2"
            strokeDasharray="5 5"
          />

          {/* Progress glowing rail */}
          <motion.line
            x1="84"
            y1="54"
            x2="556"
            y2="54"
            stroke="#3b82f6"
            strokeWidth="3"
            style={{
              scaleX: lineScaleX,
              transformOrigin: "84px 54px",
            }}
          />

          {/* Nodes */}
          {nodes.map((label, idx) => {
            const x = nodeXs[idx] ?? 84;
            const reached = idx <= activeStep;
            const current = idx === activeStep;
            const shortLabel =
              label.length > 18 ? `${label.slice(0, 17)}…` : label;

            return (
              <g key={label} transform={`translate(${x}, 54)`}>
                {/* Outer pulse halo on active node */}
                {current && (
                  <circle
                    r="24"
                    fill="rgba(37, 99, 235, 0.22)"
                    stroke="#60a5fa"
                    strokeWidth="1"
                  />
                )}
                {/* Node box */}
                <rect
                  x="-64"
                  y="-18"
                  width="128"
                  height="36"
                  rx="2"
                  fill={current ? "#2563eb" : reached ? "#0c1e3c" : "#070c17"}
                  stroke={current ? "#93c5fd" : reached ? "#3b82f6" : "#1e355e"}
                  strokeWidth={current ? "1.8" : "1.2"}
                />
                {/* Step index */}
                <text
                  x="-54"
                  y="-4"
                  fill={current ? "#dbeafe" : "#60a5fa"}
                  fontSize="8.5"
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                >
                  0{idx + 1}
                </text>
                {/* Status dot */}
                <circle
                  cx="54"
                  cy="-8"
                  r="3"
                  fill={reached ? "#10b981" : "#334155"}
                />
                {/* Node label */}
                <text
                  x="0"
                  y="10"
                  textAnchor="middle"
                  fill={current ? "#ffffff" : reached ? "#f8fafc" : "#94a3b8"}
                  fontSize="9.5"
                  fontWeight={current ? "600" : "500"}
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                >
                  {shortLabel}
                </text>
              </g>
            );
          })}

          {/* Flying Signal Packet Pill (moves continuously along rail with scroll!) */}
          <motion.g style={{ x: packetX }} transform="translate(0, 16)">
            <rect
              x="-36"
              y="-11"
              width="72"
              height="20"
              rx="10"
              fill="#10b981"
            />
            <text
              x="0"
              y="2.5"
              textAnchor="middle"
              fill="#052e16"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-ibm-plex-mono), monospace"
            >
              {meta.packets[activeStep] ?? "SYNC"}
            </text>
          </motion.g>
        </svg>
      </div>

      {/* Live scene subtitle + scrubber bar (feels like watching an interactive video!) */}
      <div className="relative z-10 mt-2 border-t border-[#1e355e] pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="text-[#f8fafc]">
            <span className="text-[#10b981]">[0{activeStep + 1}/0{nodes.length}]</span>{" "}
            {meta.captions[activeStep] ?? item.summary}
          </span>
        </div>

        {/* Scrubber timeline bar */}
        <div className="mt-2.5 h-[3px] w-full overflow-hidden bg-[#1e355e]">
          <motion.div
            style={{ width: barWidth }}
            className="h-full bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-[#10b981]"
          />
        </div>

        <p className="mt-2.5 font-mono text-[11px] text-[#94a3b8]">
          {item.stack.join(" · ")}
        </p>
      </div>
    </div>
  );
}
