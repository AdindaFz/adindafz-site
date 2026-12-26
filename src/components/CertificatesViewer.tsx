"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { CERTIFICATES, type CertificateItem } from "@/data/portfolio";

export function CertificatesViewer() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalCert, setModalCert] = useState<CertificateItem | null>(null);

  const activeCert = CERTIFICATES[activeIndex] ?? CERTIFICATES[0];

  // Subtle vertical parallax on the floating credential card while scrolling past the list
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const cardDriftY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [18, -18]
  );

  return (
    <div ref={sectionRef} className="mt-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        {/* Left: Clean numbered Swiss index (no repeated "View" links!) */}
        <ul className="divide-y divide-[#d8dee9] border-y border-[#d8dee9]">
          {CERTIFICATES.map((cert, idx) => {
            const isActive = idx === activeIndex;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <li key={cert.name}>
                <button
                  type="button"
                  data-cursor="OPEN ↗"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => {
                    setActiveIndex(idx);
                    setModalCert(cert);
                  }}
                  className={`group flex w-full items-center justify-between gap-4 px-3 py-3.5 text-left transition-colors duration-150 ${
                    isActive ? "bg-[#07142b] text-white" : "hover:bg-[#f7f8fa] text-[#0b1220]"
                  }`}
                >
                  <div className="flex min-w-0 items-baseline gap-3.5">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? "text-[#60a5fa]" : "text-[#94a3b8]"
                      }`}
                    >
                      {num}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`truncate text-sm font-semibold sm:text-[15px] ${
                          isActive ? "text-white" : "text-[#0b1220]"
                        }`}
                      >
                        {cert.name}
                      </p>
                      <p
                        className={`mt-0.5 truncate font-mono text-xs ${
                          isActive ? "text-[#cbd5e1]" : "text-[#52607a]"
                        }`}
                      >
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`shrink-0 font-mono text-xs transition-transform duration-150 ${
                      isActive
                        ? "translate-x-0 text-[#60a5fa]"
                        : "-translate-x-1 text-[#94a3b8] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    ↗
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right: Sticky Parallax Credential Card (Desktop) */}
        <div className="hidden lg:block lg:sticky lg:top-28">
          <motion.div
            style={{ y: cardDriftY }}
            className="border border-[#1e355e] bg-[#07142b] p-6 text-[#f8fafc] shadow-[10px_10px_0_#2563eb] will-change-transform"
          >
            <div className="flex items-center justify-between font-mono text-xs text-[#60a5fa]">
              <span>CREDENTIAL {String(activeIndex + 1).padStart(2, "0")} / {CERTIFICATES.length}</span>
              <span className="uppercase">{activeCert.type}</span>
            </div>

            <motion.div
              key={activeCert.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="mt-5"
            >
              <h3 className="text-xl font-bold leading-snug text-white">
                {activeCert.name}
              </h3>
              <p className="mt-2 font-mono text-xs text-[#cbd5e1]">
                {activeCert.issuer}
              </p>
              <p className="mt-1 font-mono text-xs text-[#94a3b8]">
                Issued: {activeCert.date}
              </p>
              {activeCert.credentialId && (
                <p className="mt-3 border-t border-[#1e355e] pt-3 font-mono text-[11px] text-[#60a5fa] break-all">
                  ID: {activeCert.credentialId}
                </p>
              )}
            </motion.div>

            <button
              type="button"
              onClick={() => setModalCert(activeCert)}
              data-cursor="PREVIEW"
              className="mt-6 flex w-full items-center justify-between bg-[#2563eb] px-4 py-3 font-mono text-xs font-medium text-white transition-colors duration-150 hover:bg-white hover:text-[#07142b]"
            >
              <span>Inspect document</span>
              <span>↗</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* In-site Certificate Modal Viewer */}
      {modalCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalCert.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07142b]/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setModalCert(null)}
        >
          <div
            className="flex h-[88vh] w-full max-w-5xl flex-col border border-[#1e355e] bg-[#0a0d14] text-[#f8fafc] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1e355e] px-5 py-3.5">
              <div>
                <p className="font-semibold text-white">{modalCert.name}</p>
                <p className="font-mono text-xs text-[#94a3b8]">
                  {modalCert.issuer} · {modalCert.date}
                </p>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs">
                <a
                  href={modalCert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#2563eb] bg-[#2563eb] px-3 py-1.5 text-white hover:bg-[#1d4ed8]"
                >
                  Download ↗
                </a>
                <button
                  type="button"
                  onClick={() => setModalCert(null)}
                  className="border border-[#1e355e] px-3 py-1.5 text-[#cbd5e1] hover:border-white hover:text-white"
                >
                  Close ✕
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#07142b] p-3">
              {modalCert.type === "image" ? (
                <div className="flex h-full items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={modalCert.url}
                    alt={modalCert.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ) : (
                <iframe
                  src={modalCert.url}
                  title={modalCert.name}
                  className="h-full w-full bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
