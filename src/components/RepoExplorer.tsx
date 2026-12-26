"use client";

import { useState } from "react";
import { REPO_FILES } from "@/data/portfolio";

export function RepoExplorer() {
  const [selected, setSelected] = useState(0);
  const current = REPO_FILES[selected];

  return (
    <div className="grid grid-cols-1 border border-[#07142b] lg:grid-cols-[276px_minmax(0,1fr)]">
      <div className="min-w-0 border-b border-[#d8dee9] bg-[#f7f8fa] p-4 lg:border-r lg:border-b-0">
        <p className="font-mono text-sm font-semibold text-[#07142b]">vps-infra/</p>
        <div role="tablist" aria-label="Repository files" className="mt-3 flex flex-col gap-1">
          {REPO_FILES.map((file, idx) => {
            const active = idx === selected;
            return (
              <button
                key={file.path}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(idx)}
                className={`truncate px-3 py-2 text-left font-mono text-sm transition-colors duration-150 ${
                  active
                    ? "bg-[#07142b] text-white"
                    : "text-[#0b1220] hover:bg-[#e6ebf2]"
                }`}
              >
                {file.path}
              </button>
            );
          })}
        </div>
      </div>

      <div role="tabpanel" className="min-w-0 overflow-hidden bg-[#0a0d14] p-6 text-[#f8fafc]">
        <p className="font-mono text-sm font-semibold text-[#60a5fa]">{current.path}</p>
        <pre className="mt-4 max-w-full overflow-x-auto pb-2 font-mono text-sm leading-relaxed text-[#e2e8f0]">
          <code>{current.code}</code>
        </pre>
        <p className="mt-5 border-t border-[#1e355e] pt-4 text-sm text-[#94a3b8]">
          Why this file exists: {current.why}
        </p>
      </div>
    </div>
  );
}
