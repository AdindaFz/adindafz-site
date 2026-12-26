"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

/**
 * Step 2 — Transparent 3-Layer Architectural SVG
 * Separates vertically on scroll AND shifts in 2.5D depth on pointer hover!
 */
export function ServerDepthVisual({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const backY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [18, -18]);
  const midY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [34, -34]);
  const frontY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [54, -54]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setHovered(true);
    setPointer({ x: nx, y: ny });
  };

  const resetPointer = () => {
    setHovered(false);
    setPointer({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      data-cursor="2.5D DEPTH"
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerUp={resetPointer}
      onPointerLeave={resetPointer}
      aria-label="Layered server infrastructure diagram: Edge and TLS, Reverse Proxy, and Applications and Database"
      className={`relative w-full select-none ${compact ? "h-[180px] sm:h-[210px]" : "h-[240px]"}`}
    >
      {/* Layer 1 — Background plane (0.25x scroll + subtle opposing hover tilt) */}
      <motion.svg
        style={{ y: backY }}
        animate={{
          x: prefersReduced ? 0 : pointer.x * -6,
          translateY: prefersReduced ? 0 : pointer.y * -4 + (hovered ? 8 : 0),
        }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        viewBox="0 0 360 220"
        className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
        fill="none"
      >
        <g opacity="0.88">
          <polygon
            points="180,126 320,164 180,202 40,164"
            fill="#0c1e3c"
            stroke={hovered ? "#3b82f6" : "#1e355e"}
            strokeWidth="1.5"
          />
          <text
            x="180"
            y="168"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="11"
            fontFamily="var(--font-ibm-plex-mono), monospace"
          >
            03 · Apps &amp; PostgreSQL
          </text>
        </g>
      </motion.svg>

      {/* Layer 2 — Midground plane (0.55x scroll + medium hover shift) */}
      <motion.svg
        style={{ y: midY }}
        animate={{
          x: prefersReduced ? 0 : pointer.x * 8,
          translateY: prefersReduced ? 0 : pointer.y * 5,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        viewBox="0 0 360 220"
        className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
        fill="none"
      >
        <g>
          <polygon
            points="180,76 320,114 180,152 40,114"
            fill="#0a0d14"
            fillOpacity="0.94"
            stroke={hovered ? "#60a5fa" : "#2563eb"}
            strokeWidth="1.5"
          />
          <text
            x="180"
            y="118"
            textAnchor="middle"
            fill="#60a5fa"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-ibm-plex-mono), monospace"
          >
            02 · Nginx Proxy &amp; Firewall
          </text>
        </g>
      </motion.svg>

      {/* Layer 3 — Foreground plane (1.0x scroll + crisp forward lift on hover) */}
      <motion.svg
        style={{ y: frontY }}
        animate={{
          x: prefersReduced ? 0 : pointer.x * 16,
          translateY: prefersReduced ? 0 : pointer.y * 10 + (hovered ? -8 : 0),
        }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        viewBox="0 0 360 220"
        className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
        fill="none"
      >
        <g>
          <polygon
            points="180,26 320,64 180,102 40,64"
            fill="#2563eb"
            fillOpacity="0.94"
            stroke={hovered ? "#ffffff" : "#93c5fd"}
            strokeWidth="1.5"
          />
          <circle cx="108" cy="64" r="4" fill="#10b981" />
          <text
            x="186"
            y="68"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-ibm-plex-mono), monospace"
          >
            01 · HTTPS &amp; Live Monitor
          </text>
        </g>
      </motion.svg>
    </div>
  );
}
