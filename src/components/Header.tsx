"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/notes/", label: "Notes" },
  { href: "/live/", label: "Live" },
  { href: "/about/", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-200 ease-out ${
        scrolled
          ? "bg-[#f7f8fa]/95 border-[#d8dee9] backdrop-blur-sm"
          : "bg-[#f7f8fa] border-[#d8dee9]"
      }`}
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
        <div className="flex items-center justify-between px-6 py-4 lg:border-r lg:border-[#d8dee9] lg:px-12">
          <Link
            href="/"
            className="group flex items-center gap-3 font-mono text-base font-bold tracking-tight text-[#07142b] transition-colors duration-150 hover:text-[#2563eb]"
          >
            <span
              className="inline-flex h-8 w-8 items-center justify-center bg-[#07142b] transition-colors duration-150 group-hover:bg-[#2563eb]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none">
                <rect x="8" y="50" width="48" height="6" fill="#60a5fa" />
                <path d="M12 44L21.5 15H27.5L37 44H30.8L29 38H19.8L18 44H12ZM21.2 33H27.6L24.4 22.2L21.2 33Z" fill="#ffffff" />
                <path d="M39 25H53V29.4L44.8 39.4H53.2V44H38.6V39.6L46.8 29.6H39V25Z" fill="#93c5fd" />
              </svg>
            </span>
            <span>Adinda F. J.</span>
          </Link>
          <span className="hidden font-mono text-sm text-[#07142b] lg:inline" aria-hidden="true">
            +
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="border border-[#0b1220] px-3 py-1.5 font-mono text-sm text-[#0b1220] lg:hidden"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center justify-between px-8 py-4 lg:flex lg:px-12"
        >
          <span className="font-mono text-sm text-[#52607a]">
            Infrastructure and DevOps
          </span>
          <div className="flex items-center gap-7">
            {LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-mono text-sm transition-colors duration-150 ${
                    active ? "text-[#2563eb] font-semibold" : "text-[#0b1220] hover:text-[#2563eb]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href="/Adinda_Fahmawati_Jais_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="PDF ↗"
              className="group inline-flex items-center gap-1.5 bg-[#07142b] px-4 py-2 font-mono text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-[#2563eb]"
            >
              <span>Resume</span>
              <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>
        </nav>
      </div>

      {menuOpen && (
        <div className="border-t border-[#d8dee9] bg-[#f7f8fa] px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-mono text-base text-[#0b1220]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="/Adinda_Fahmawati_Jais_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-fit bg-[#07142b] px-4 py-2.5 font-mono text-sm text-white"
            >
              Download Resume (PDF) ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
