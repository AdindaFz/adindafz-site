"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "interactive" | "dark-stage";

export function InteractiveCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest<HTMLElement>(
        "a, button, [role='tab'], [data-cursor]"
      );

      if (interactiveEl) {
        const custom = interactiveEl.getAttribute("data-cursor");
        if (custom === "stage") {
          setMode("dark-stage");
          setLabel("");
        } else {
          setMode("interactive");
          if (custom) {
            setLabel(custom);
          } else if (interactiveEl.tagName === "A") {
            setLabel("OPEN ↗");
          } else {
            setLabel("SELECT");
          }
        }
      } else {
        setMode("default");
        setLabel("");
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] hidden transition-opacity duration-200 lg:block ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Crisp center Swiss crosshair dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 transition-[width,height,background-color,transform] duration-150 ease-out ${
            mode === "interactive"
              ? "h-1.5 w-1.5 bg-[#60a5fa]"
              : "h-2 w-2 bg-[#2563eb]"
          } ${pressed ? "scale-75" : "scale-100"}`}
        />
      </div>

      {/* Smooth trailing 0px architectural Swiss reticle / contextual label */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        {mode === "interactive" && label ? (
          <div
            className={`ml-3.5 mt-3.5 border border-[#60a5fa] bg-[#07142b]/95 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-white shadow-sm transition-transform duration-150 ease-out ${
              pressed ? "scale-95" : "scale-100"
            }`}
          >
            {label}
          </div>
        ) : (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 border transition-[width,height,border-color,background-color,transform] duration-200 ease-out ${
              mode === "dark-stage"
                ? "h-11 w-11 border-[#60a5fa] bg-[#2563eb]/10"
                : "h-7 w-7 border-[#2563eb]/70 bg-transparent"
            } ${pressed ? "scale-75" : "scale-100"}`}
          />
        )}
      </div>
    </div>
  );
}
