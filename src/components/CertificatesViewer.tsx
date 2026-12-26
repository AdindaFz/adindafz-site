"use client";

import { useState } from "react";
import { CERTIFICATES, type CertificateItem } from "@/data/portfolio";

export function CertificatesViewer() {
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  return (
    <>
      <ul className="mt-5 divide-y divide-[#d8dee9] border-y border-[#d8dee9]">
        {CERTIFICATES.map((cert) => (
          <li
            key={cert.name}
            className="flex flex-wrap items-center justify-between gap-4 py-4"
          >
            <div>
              <p className="text-base font-semibold text-[#0b1220]">{cert.name}</p>
              <p className="mt-0.5 font-mono text-xs text-[#52607a]">
                {cert.issuer} · {cert.date}
                {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}
              </p>
            </div>
            <div className="flex items-center gap-4 font-mono text-sm">
              <button
                type="button"
                onClick={() => setSelected(cert)}
                className="border border-[#07142b] bg-[#07142b] px-3 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:border-[#2563eb] hover:bg-[#2563eb]"
              >
                Preview in site
              </button>
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#2563eb] underline underline-offset-4 transition-colors duration-150 hover:text-[#07142b]"
              >
                Open file ↗
              </a>
            </div>
          </li>
        ))}
      </ul>

      {/* In-site Certificate Modal Viewer */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07142b]/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setSelected(null)}
        >
          <div
            className="flex h-[88vh] w-full max-w-5xl flex-col border border-[#1e355e] bg-[#0a0d14] text-[#f8fafc] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1e355e] px-5 py-3.5">
              <div>
                <p className="font-semibold text-white">{selected.name}</p>
                <p className="font-mono text-xs text-[#94a3b8]">
                  {selected.issuer} · {selected.date}
                </p>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs">
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#2563eb] bg-[#2563eb] px-3 py-1.5 text-white hover:bg-[#1d4ed8]"
                >
                  Open / Download ↗
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="border border-[#1e355e] px-3 py-1.5 text-[#cbd5e1] hover:border-white hover:text-white"
                >
                  Close ✕
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#07142b] p-3">
              {selected.type === "image" ? (
                <div className="flex h-full items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selected.url}
                    alt={selected.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ) : (
                <iframe
                  src={selected.url}
                  title={selected.name}
                  className="h-full w-full bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
