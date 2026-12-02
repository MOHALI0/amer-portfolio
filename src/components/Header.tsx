"use client";

import React, { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Selected Works", href: "#selected-works" },
  { label: "About & Focus", href: "#about-focus" },
  { label: "Tools & Skills", href: "#tools-skills" },
  { label: "Contact", href: "#contact" },
];

/**
 * Sticky minimalist architectural header with monogram, anchor navigation,
 * and direct PDF portfolio download action.
 */
export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFD7BF] bg-[#F5F5F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        {/* Left: Monogram & Architect Identity */}
        <a
          href="#top"
          className="group flex items-center gap-3.5 text-[#3F2305] focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center border border-[#3F2305] bg-[#F2EAD3] font-serif text-base font-semibold tracking-wider transition-colors group-hover:bg-[#3F2305] group-hover:text-[#F5F5F5]">
            {PERSONAL_INFO.monogram}
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-semibold tracking-wide leading-none">
              {PERSONAL_INFO.name}
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#3F2305]/70">
              Architecture Portfolio
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-xs font-medium uppercase tracking-[0.18em] text-[#3F2305]/85 transition-colors hover:text-[#3F2305] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#3F2305] after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Download PDF Portfolio CTA */}
        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.pdfHref}
            download={PERSONAL_INFO.pdfFilename}
            className="hidden items-center gap-2 border border-[#3F2305] bg-[#3F2305] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F5] transition-all hover:bg-[#3F2305]/90 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Download PDF Portfolio</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#DFD7BF] bg-[#F2EAD3] text-[#3F2305] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DFD7BF] bg-[#F2EAD3] px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#DFD7BF] pb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#3F2305]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PERSONAL_INFO.pdfHref}
              download={PERSONAL_INFO.pdfFilename}
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 bg-[#3F2305] px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F5]"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Download PDF Portfolio</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
