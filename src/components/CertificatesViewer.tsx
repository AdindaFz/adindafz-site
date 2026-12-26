"use client";

import { useState } from "react";
import { CERTIFICATES, type CertificateItem } from "@/data/portfolio";

export function CertificatesViewer() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [modalCert, setModalCert] = useState<CertificateItem | null>(null);

  return (
    <div className="mt-6">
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
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => {
                  setActiveIndex(idx);
                  setModalCert(cert);
                }}
                className={`group flex w-full items-center justify-between gap-4 px-3 py-3.5 text-left transition-colors duration-150 ${
                  isActive ? "bg-[#07142b] text-white" : "text-[#0b1220] hover:bg-[#f7f8fa]"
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
                      className={`text-sm font-semibold leading-snug sm:truncate sm:text-[15px] ${
                        isActive ? "text-white" : "text-[#0b1220]"
                      }`}
                    >
                      {cert.name}
                    </p>
                    <p
                      className={`mt-1 font-mono text-xs leading-relaxed sm:mt-0.5 sm:truncate ${
                        isActive ? "text-[#cbd5e1]" : "text-[#52607a]"
                      }`}
                    >
                      {cert.issuer} · {cert.date}
                      {cert.credentialId ? (
                        <span className="hidden sm:inline"> · {cert.credentialId}</span>
                      ) : null}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className={`shrink-0 font-mono text-sm transition-transform duration-150 ${
                    isActive
                      ? "translate-x-0 text-[#60a5fa] opacity-100"
                      : "text-[#2563eb] opacity-100 lg:-translate-x-1 lg:text-[#94a3b8] lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100"
                  }`}
                >
                  ↗
                </span>
              </button>
            </li>
          );
        })}
      </ul>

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
