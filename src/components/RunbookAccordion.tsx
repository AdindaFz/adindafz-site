"use client";

import Link from "next/link";
import { useState } from "react";
import { RUNBOOK_NOTES } from "@/data/portfolio";

export function RunbookAccordion({ showAllLink = true }: { showAllLink?: boolean }) {
  const [openId, setOpenId] = useState<string | null>(RUNBOOK_NOTES[0].id);

  return (
    <section className="border-b border-[#d8dee9] bg-white text-[#0b1220]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[38%_62%]">
        <div className="border-b border-[#d8dee9] px-6 py-14 lg:border-r lg:border-b-0 lg:px-12 lg:py-20">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-[#0b1220]">
              Logs before guessing
            </h2>
            <p className="mt-3 font-mono text-sm text-[#52607a]">
              4 real VPS fixes documented. Click a row to inspect.
            </p>
            {showAllLink && (
              <Link
                href="/notes/"
                className="mt-6 inline-block font-mono text-sm font-medium text-[#2563eb] underline underline-offset-4 transition-colors duration-150 hover:text-[#07142b]"
              >
                Open all runbook notes ↗
              </Link>
            )}
          </div>
        </div>

        <div className="px-6 py-14 lg:px-12 lg:py-20">
          <div className="border-t border-[#d8dee9]">
            {RUNBOOK_NOTES.map((note) => {
              const isOpen = openId === note.id;
              return (
                <div key={note.id} className="border-b border-[#d8dee9]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    data-cursor={isOpen ? "CLOSE" : "READ +"}
                    onClick={() => setOpenId(isOpen ? null : note.id)}
                    className={`group flex w-full items-center justify-between gap-4 border-l-2 px-4 py-5 text-left transition-[background-color,border-color,padding-left] duration-150 ${
                      isOpen
                        ? "border-l-[#2563eb] bg-[#f7f8fa] pl-5"
                        : "border-l-transparent bg-white hover:border-l-[#2563eb] hover:bg-[#f7f8fa] hover:pl-5"
                    }`}
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                      <span className="font-mono text-sm text-[#52607a] tabular-nums">
                        {note.date}
                      </span>
                      <span className="text-base font-semibold text-[#0b1220] transition-colors duration-150 group-hover:text-[#2563eb]">
                        {note.title}
                      </span>
                    </div>
                    <span
                      className={`inline-block font-mono text-lg font-bold text-[#2563eb] transition-transform duration-150 ${
                        isOpen ? "rotate-180" : "group-hover:rotate-90"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="bg-[#f7f8fa] px-4 pb-6 pt-2 text-base text-[#0b1220]">
                      <dl className="grid grid-cols-1 gap-4 border-t border-[#d8dee9] pt-4 sm:grid-cols-2">
                        <div>
                          <dt className="font-mono text-sm font-semibold text-[#52607a]">Symptom</dt>
                          <dd className="mt-1 text-sm text-[#0b1220]">{note.symptom}</dd>
                        </div>
                        <div>
                          <dt className="font-mono text-sm font-semibold text-[#52607a]">What I checked</dt>
                          <dd className="mt-1 font-mono text-sm text-[#07142b]">{note.checked}</dd>
                        </div>
                        <div>
                          <dt className="font-mono text-sm font-semibold text-[#52607a]">Cause</dt>
                          <dd className="mt-1 text-sm text-[#0b1220]">{note.cause}</dd>
                        </div>
                        <div>
                          <dt className="font-mono text-sm font-semibold text-[#52607a]">Fix and prevention</dt>
                          <dd className="mt-1 text-sm text-[#0b1220]">
                            {note.fix} {note.prevention}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
