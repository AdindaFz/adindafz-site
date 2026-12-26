"use client";

import { useState } from "react";
import { SANITIZED_SRS_SCENARIOS } from "@/data/portfolio";

export function SrsExplorer() {
  const [selected, setSelected] = useState(0);
  const scenario = SANITIZED_SRS_SCENARIOS[selected];

  return (
    <div className="border border-[#07142b] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d8dee9] bg-[#f7f8fa] px-5 py-4">
        <div role="tablist" aria-label="Sanitized SRS scenarios" className="flex flex-wrap gap-4 font-mono text-sm">
          {SANITIZED_SRS_SCENARIOS.map((item, idx) => {
            const active = idx === selected;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(idx)}
                className={`transition-colors duration-150 ${
                  active
                    ? "font-semibold text-[#2563eb] underline underline-offset-4"
                    : "text-[#52607a] hover:text-[#0b1220]"
                }`}
              >
                {item.id} ({item.role})
              </button>
            );
          })}
        </div>
        <span className="font-mono text-sm text-[#52607a]">Sanitized sample · Coaching LMS</span>
      </div>

      <div role="tabpanel" className="p-6">
        <h3 className="text-base font-bold text-[#0b1220]">
          {scenario.id}: {scenario.title}
        </h3>
        <p className="mt-2 text-sm text-[#52607a]">Pre-condition: {scenario.pre}</p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#07142b] bg-[#07142b] font-mono text-white">
                <th className="px-4 py-3 font-medium">User action</th>
                <th className="px-4 py-3 font-medium">System response</th>
              </tr>
            </thead>
            <tbody>
              {scenario.steps.map((st, idx) => (
                <tr key={idx} className="border-b border-[#d8dee9]">
                  <td className="px-4 py-3 align-top text-[#0b1220]">{st.user}</td>
                  <td className="px-4 py-3 align-top text-[#0b1220]">{st.system}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-[#0b1220]">
          <span className="font-mono font-semibold text-[#52607a]">Post-condition:</span> {scenario.post}
        </p>
        <p className="mt-2 text-sm text-[#0b1220]">
          <span className="font-mono font-semibold text-[#047857]">UAT check:</span> {scenario.uat}
        </p>
      </div>
    </div>
  );
}
