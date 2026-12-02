import React from "react";
import { SOFTWARE_SKILLS } from "@/data/portfolio";

/**
 * Categorized technical toolchain & software proficiency matrix styled
 * as a crisp architectural specification schedule.
 */
export function SkillsSection() {
  return (
    <section
      id="tools-skills"
      className="arch-grid-bg-fine border-b border-[#DFD7BF] bg-[#F5F5F5] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#DFD7BF] pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#3F2305]/70">
              03 / Software &amp; Technical Skills
            </span>
            <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#3F2305] sm:text-5xl">
              Digital Drafting &amp; Visualization Stack
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3F2305]/80">
            Integrated BIM, NURBS modeling, real-time architectural rendering,
            and editorial board composition workflow.
          </p>
        </div>

        {/* Categorized 4-Column Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {SOFTWARE_SKILLS.map((group) => (
            <div
              key={group.category}
              className="flex flex-col justify-between border border-[#DFD7BF] bg-[#F2EAD3] p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#DFD7BF] pb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                  <span>{group.code}</span>
                  <span>Toolchain</span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#3F2305]">
                  {group.category}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#3F2305]/80">
                  {group.description}
                </p>

                <div className="mt-6 space-y-3">
                  {group.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="border border-[#DFD7BF] bg-[#F5F5F5] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#3F2305]">
                          {tool.name}
                        </span>
                        <span className="border border-[#DFD7BF] bg-[#F2EAD3] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#3F2305]">
                          {tool.proficiency}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#3F2305]/75">
                        {tool.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
