"use client";

import React from "react";
import { ArrowUpRight, Compass, Image as ImageIcon, Ruler } from "lucide-react";
import { ArchitecturalProject, PROJECTS } from "@/data/portfolio";

interface SelectedWorksProps {
  onSelectProject: (project: ArchitecturalProject, assetId?: string) => void;
}

/**
 * Editorial showcase of Amer Saleh Al Sedran's two primary studio projects
 * with alternating Swiss grid layouts, plan thumbnails, and case-study triggers.
 */
export function SelectedWorks({ onSelectProject }: SelectedWorksProps) {
  return (
    <section
      id="selected-works"
      className="border-b border-[#DFD7BF] bg-[#F5F5F5] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#DFD7BF] pb-8 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#3F2305]/70">
              01 / Selected Academic Works
            </span>
            <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#3F2305] sm:text-5xl">
              Architectural Studio Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3F2305]/80">
            Select either project below to inspect the complete architectural
            case study, CAD floor plans, elevations, sections, and 3D renders in
            zoomable detail.
          </p>
        </div>

        {/* Project Spreads */}
        <div className="space-y-16">
          {PROJECTS.map((project, idx) => {
            const renders = project.assets.filter((a) => a.category === "render");
            const drawings = project.assets.filter((a) => a.category === "drawing");
            const isEven = idx % 2 === 1;

            // Quick-preview thumbnails: Ground Floor, Site Plan / Massing, Aerial Render
            const quickPreviews = [
              drawings[0],
              drawings[1],
              drawings[2] ?? renders[1],
              renders[1],
            ].filter(Boolean);

            return (
              <article
                key={project.id}
                className="relative border border-[#DFD7BF] bg-[#F2EAD3] p-6 sm:p-8 lg:p-10"
              >
                {/* Drafting Corner Registration Ticks */}
                <span className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-[#3F2305]/50" />
                <span className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-[#3F2305]/50" />
                <span className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[#3F2305]/50" />
                <span className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[#3F2305]/50" />

                {/* Top Metadata Bar */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#DFD7BF] pb-4">
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-4xl font-semibold leading-none text-[#3F2305] tabular-nums">
                      {project.number}
                    </span>
                    <div className="h-8 w-px bg-[#DFD7BF]" />
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                        {project.studioLabel}
                      </div>
                      <div className="text-xs font-medium text-[#3F2305]">
                        {project.typology}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#3F2305]/80">
                    <span className="inline-flex items-center gap-1.5 border border-[#DFD7BF] bg-[#F5F5F5] px-3 py-1">
                      <ImageIcon className="h-3 w-3" />
                      <span>{renders.length} 3D Renders</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 border border-[#DFD7BF] bg-[#F5F5F5] px-3 py-1">
                      <Ruler className="h-3 w-3" />
                      <span>{drawings.length} Drawings &amp; Plans</span>
                    </span>
                  </div>
                </div>

                {/* 12-Column Asymmetric Content Layout */}
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Visual Plate Column */}
                  <div
                    className={`lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group relative block w-full overflow-hidden border border-[#DFD7BF] bg-[#F5F5F5] p-2 text-left"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden">
                        <img
                          src={project.heroImage}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="mt-2 flex items-center justify-between px-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3F2305]/75">
                        <span>Plate {project.number}.01 — Primary Perspective</span>
                        <span className="text-[#3F2305] group-hover:underline">
                          Click to Inspect Case Study →
                        </span>
                      </div>
                    </button>

                    {/* 4 Quick-Inspect Plate Strip */}
                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {quickPreviews.map((asset) => (
                        <button
                          key={asset.id}
                          type="button"
                          onClick={() => onSelectProject(project, asset.id)}
                          className="group border border-[#DFD7BF] bg-[#F5F5F5] p-1.5 text-left transition-colors hover:border-[#3F2305]"
                        >
                          <div
                            className={`aspect-[16/10] w-full overflow-hidden border border-[#DFD7BF]/60 ${
                              asset.category === "drawing" && asset.lightGround
                                ? "bg-white p-1"
                                : "bg-[#F5F5F5]"
                            }`}
                          >
                            <img
                              src={asset.src}
                              alt={asset.title}
                              className={`h-full w-full ${
                                asset.category === "drawing"
                                  ? "object-contain"
                                  : "object-cover"
                              } transition-transform duration-300 group-hover:scale-[1.03]`}
                            />
                          </div>
                          <div className="mt-1.5 truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-[#3F2305]">
                            {asset.subCategory}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Narrative & Specifications Column */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-5 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div>
                      <h3 className="font-serif text-3xl font-semibold leading-tight text-[#3F2305] sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#3F2305]/70">
                        {project.subtitle}
                      </p>

                      <p className="mt-5 text-sm leading-relaxed text-[#3F2305]/85">
                        {project.conceptStatement}
                      </p>

                      {/* Key Project Facts Table */}
                      <div className="mt-6 border-t border-[#DFD7BF] pt-4">
                        <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3F2305]/70">
                          <Compass className="h-3.5 w-3.5" />
                          <span>Site &amp; Studio Parameters</span>
                        </div>
                        <dl className="divide-y divide-[#DFD7BF]">
                          <div className="flex justify-between gap-4 py-2 text-xs">
                            <dt className="font-semibold text-[#3F2305]/70">
                              Location
                            </dt>
                            <dd className="text-right font-medium text-[#3F2305]">
                              {project.location}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-4 py-2 text-xs">
                            <dt className="font-semibold text-[#3F2305]/70">
                              Supervisor
                            </dt>
                            <dd className="text-right font-medium text-[#3F2305]">
                              {project.supervisor}
                            </dd>
                          </div>
                          {project.specs.slice(0, 3).map((spec) => (
                            <div
                              key={spec.label}
                              className="flex justify-between gap-4 py-2 text-xs"
                            >
                              <dt className="font-semibold text-[#3F2305]/70">
                                {spec.label}
                              </dt>
                              <dd className="text-right font-medium text-[#3F2305]">
                                {spec.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-2.5 bg-[#3F2305] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F5F5] transition-colors hover:bg-[#3F2305]/90"
                      >
                        <span>Open Architectural Case Study</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onSelectProject(project, drawings[0]?.id)
                        }
                        className="inline-flex items-center gap-2 border border-[#3F2305] bg-[#F5F5F5] px-4 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#3F2305] transition-colors hover:bg-[#3F2305] hover:text-[#F5F5F5]"
                      >
                        <span>Inspect Floor Plan</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
