"use client";

import React, { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Compass, Layers } from "lucide-react";
import { PERSONAL_INFO, PROJECTS, ArchitecturalProject } from "@/data/portfolio";

interface HeroSectionProps {
  onSelectProject: (project: ArchitecturalProject) => void;
}

/**
 * Asymmetric editorial hero featuring Amer Saleh Al Sedran's architectural identity,
 * Najran University credentials, primary CTA, and an interactive featured plate preview.
 */
export function HeroSection({ onSelectProject }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const featured = PROJECTS[activeIndex];

  return (
    <section
      id="top"
      className="arch-grid-bg relative border-b border-[#DFD7BF] bg-[#F5F5F5]"
    >
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-20">
        {/* Top Drafting Status Line */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#DFD7BF] pb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#3F2305]/75">
          <div className="flex items-center gap-2.5">
            <Compass className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{PERSONAL_INFO.institution}</span>
          </div>
          <div className="flex items-center gap-6 tabular-nums">
            <span>ID: {PERSONAL_INFO.universityId}</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">{PERSONAL_INFO.location}</span>
          </div>
        </div>

        {/* 12-Column Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 5 Columns: Identity & Editorial Statement */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 border border-[#DFD7BF] bg-[#F2EAD3] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3F2305]">
              <span>Monograph Edition</span>
              <span className="text-[#3F2305]/40">/</span>
              <span>Fourth-Year Portfolio</span>
            </div>

            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[0.96] tracking-tight text-[#3F2305] sm:text-6xl xl:text-[68px]">
              Amer Saleh
              <br />
              Al Sedran
            </h1>

            <p className="mt-6 border-l-2 border-[#3F2305] pl-4 text-sm font-medium leading-relaxed tracking-wide text-[#3F2305]">
              {PERSONAL_INFO.headline}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[#3F2305]/80 sm:text-[15px]">
              Selected academic architectural works bridging civic clarity,
              climate-responsive spatial organization, and high-resolution 3D
              visualization in Najran, Saudi Arabia.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#selected-works"
                className="inline-flex items-center gap-2.5 bg-[#3F2305] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F5F5] transition-all hover:bg-[#3F2305]/90"
              >
                <span>Explore Selected Works</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
              </a>

              <a
                href={PERSONAL_INFO.pdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#DFD7BF] bg-[#F2EAD3] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#3F2305] transition-colors hover:border-[#3F2305]"
              >
                <span>Inspect Monograph PDF</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </div>

            {/* Project Quick Index Table */}
            <div className="mt-12 border-t border-[#DFD7BF] pt-6">
              <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/65">
                <span>Featured Studio Index</span>
                <span>02 Projects</span>
              </div>
              <div className="divide-y divide-[#DFD7BF] border-y border-[#DFD7BF]">
                {PROJECTS.map((proj, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between px-3 py-3 text-left transition-colors ${
                        isActive
                          ? "bg-[#F2EAD3] text-[#3F2305]"
                          : "bg-transparent text-[#3F2305]/75 hover:bg-[#F2EAD3]/50 hover:text-[#3F2305]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="font-serif text-lg font-semibold tabular-nums">
                          {proj.number}
                        </span>
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-[0.14em]">
                            {proj.title}
                          </div>
                          <div className="text-[11px] text-[#3F2305]/70">
                            {proj.typology}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.18em]">
                        {isActive ? "Active Plate" : "Preview"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Framed Architectural Plate */}
          <div className="lg:col-span-7">
            <div className="relative border border-[#DFD7BF] bg-[#F2EAD3] p-4 sm:p-6">
              {/* Architectural Corner Registration Marks */}
              <span className="pointer-events-none absolute -left-1.5 -top-1.5 h-3 w-3 border-l border-t border-[#3F2305]" />
              <span className="pointer-events-none absolute -right-1.5 -top-1.5 h-3 w-3 border-r border-t border-[#3F2305]" />
              <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b border-l border-[#3F2305]" />
              <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b border-r border-[#3F2305]" />

              {/* Plate Header Strip */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3F2305]/80">
                <span className="flex items-center gap-1.5">
                  <Layers className="h-3 w-3" strokeWidth={1.75} />
                  <span>Plate {featured.number}.01 — Featured Render</span>
                </span>
                <span className="tabular-nums">{featured.studioLabel}</span>
              </div>

              {/* Hero Image Frame (Strict 16:9 ratio preserved) */}
              <button
                type="button"
                onClick={() => onSelectProject(featured)}
                className="group relative block w-full overflow-hidden border border-[#DFD7BF] bg-[#F5F5F5] text-left focus:outline-none"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={featured.heroImage}
                    alt={`${featured.title} featured exterior perspective`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="absolute bottom-3 right-3 border border-[#DFD7BF] bg-[#3F2305]/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F5F5F5] opacity-95 transition-opacity group-hover:opacity-100">
                  Open Case Study →
                </div>
              </button>

              {/* Plate Footer & Mini Plan Preview */}
              <div className="mt-4 grid grid-cols-1 items-center gap-4 border-t border-[#DFD7BF] pt-4 sm:grid-cols-12">
                <div className="sm:col-span-8">
                  <h2 className="font-serif text-2xl font-semibold text-[#3F2305]">
                    {featured.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#3F2305]/80">
                    {featured.shortDescription}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(featured)}
                  className="group flex items-center gap-3 border border-[#DFD7BF] bg-[#F5F5F5] p-2 text-left transition-colors hover:border-[#3F2305] sm:col-span-4"
                >
                  <div className="h-14 w-20 shrink-0 overflow-hidden border border-[#DFD7BF] bg-white p-0.5">
                    <img
                      src={featured.planHighlightImage}
                      alt={`${featured.title} ground floor plan thumbnail`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3F2305]">
                      Floor Plan 1:200
                    </div>
                    <div className="mt-0.5 text-[10px] text-[#3F2305]/70 group-hover:underline">
                      Inspect drawings
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
