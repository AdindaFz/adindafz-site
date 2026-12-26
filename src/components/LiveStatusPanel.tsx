"use client";

import { useEffect, useState } from "react";

interface LiveState {
  status: "loading" | "up" | "unavailable";
  checkedAt: string;
}

export function LiveStatusPanel() {
  const [state, setState] = useState<LiveState>({
    status: "loading",
    checkedAt: "",
  });

  useEffect(() => {
    let active = true;
    fetch("/api/status", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("unavailable");
        return res.json();
      })
      .then(() => {
        if (!active) return;
        setState({
          status: "up",
          checkedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        });
      })
      .catch(() => {
        if (!active) return;
        setState({
          status: "unavailable",
          checkedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        });
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="border border-[#1e355e] bg-[#0a0d14] p-6 font-mono text-sm text-[#f8fafc]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e355e] pb-4">
        <span className="text-[#60a5fa]">Public monitor status</span>
        <span
          className={
            state.status === "up"
              ? "text-[#10b981]"
              : state.status === "loading"
                ? "text-[#94a3b8]"
                : "text-[#f59e0b]"
          }
        >
          {state.status === "up"
            ? `All systems up (${state.checkedAt})`
            : state.status === "loading"
              ? "Checking /api/status..."
              : "Direct API check unavailable locally (open status page below)"}
        </span>
      </div>

      <div className="mt-4 divide-y divide-[#1e355e]">
        <div className="flex items-center justify-between py-3">
          <span>adindafz.my.id (Nginx static export)</span>
          <span className="text-[#10b981]">HTTPS · Port 443</span>
        </div>
        <div className="flex items-center justify-between py-3">
          <span>adindafz.my.id/radar/ (Incident Radar)</span>
          <span className="text-[#10b981]">127.0.0.1:8090 · systemd</span>
        </div>
        <div className="flex items-center justify-between py-3">
          <span>status.adindafz.my.id (Uptime Kuma v2)</span>
          <span className="text-[#10b981]">127.0.0.1:3001</span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href="https://adindafz.my.id/radar/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#2563eb] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1d4ed8]"
        >
          Open Incident Radar ↗
        </a>
        <a
          href="https://status.adindafz.my.id"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white px-4 py-2.5 text-sm font-medium text-[#07142b] transition-colors duration-150 hover:bg-[#60a5fa]"
        >
          Open status.adindafz.my.id ↗
        </a>
      </div>
    </div>
  );
}
