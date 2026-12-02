import React from "react";
import { GraduationCap, MapPin } from "lucide-react";
import { FOCUS_DISCIPLINES, PERSONAL_INFO } from "@/data/portfolio";

/**
 * Two-column editorial biography and structured breakdown of Amer Saleh Al Sedran's
 * four core architectural disciplines.
 */
export function AboutSection() {
  return (
    <section
      id="about-focus"
      className="border-b border-[#DFD7BF] bg-[#F2EAD3] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Title Row */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#DFD7BF] pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#3F2305]/70">
              02 / Profile &amp; Core Focus
            </span>
            <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#3F2305] sm:text-5xl">
              Architectural Approach &amp; Disciplines
            </h2>
          </div>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#3F2305]/75">
            {PERSONAL_INFO.academicStanding}
          </span>
        </div>

        {/* Two-Column Editorial Spread */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Biography & Academic Credentials */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="border border-[#DFD7BF] bg-[#F5F5F5] p-6 sm:p-8">
                <div className="mb-5 flex items-center justify-between border-b border-[#DFD7BF] pb-4">
                  <span className="flex h-12 w-12 items-center justify-center bg-[#3F2305] font-serif text-xl font-semibold text-[#F5F5F5]">
                    {PERSONAL_INFO.monogram}
                  </span>
                  <div className="text-right text-[11px] uppercase tracking-[0.18em] text-[#3F2305]/70 tabular-nums">
                    <div>Student ID: {PERSONAL_INFO.universityId}</div>
                    <div className="mt-0.5 font-semibold text-[#3F2305]">
                      Class of 4th Year
                    </div>
                  </div>
                </div>

                <h3 className="font-serif text-3xl font-semibold text-[#3F2305]">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#3F2305]/75">
                  {PERSONAL_INFO.headline}
                </p>

                <blockquote className="mt-6 border-l-2 border-[#3F2305] pl-4 text-sm leading-[1.8] text-[#3F2305]/90 sm:text-[15px]">
                  {PERSONAL_INFO.bio}
                </blockquote>

                <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#DFD7BF] pt-5 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <GraduationCap
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#3F2305]"
                      strokeWidth={1.75}
                    />
                    <div className="text-xs">
                      <div className="font-semibold uppercase tracking-[0.14em] text-[#3F2305]">
                        Institution
                      </div>
                      <div className="mt-0.5 text-[#3F2305]/80">
                        {PERSONAL_INFO.institution}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#3F2305]"
                      strokeWidth={1.75}
                    />
                    <div className="text-xs">
                      <div className="font-semibold uppercase tracking-[0.14em] text-[#3F2305]">
                        Region
                      </div>
                      <div className="mt-0.5 text-[#3F2305]/80">
                        {PERSONAL_INFO.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Four Core Focus Areas Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {FOCUS_DISCIPLINES.map((item) => (
                <div
                  key={item.index}
                  className="flex flex-col justify-between border border-[#DFD7BF] bg-[#F5F5F5] p-6 transition-colors hover:border-[#3F2305]"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3 border-b border-[#DFD7BF] pb-3">
                      <span className="shrink-0 font-serif text-2xl font-semibold text-[#3F2305] tabular-nums">
                        {item.index}
                      </span>
                      <span className="text-right text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3F2305]/65">
                        {item.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[#3F2305]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3F2305]/80">
                      {item.description}
                    </p>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-[#DFD7BF] pt-4">
                    {item.keyAspects.map((aspect) => (
                      <li
                        key={aspect}
                        className="border border-[#DFD7BF] bg-[#F2EAD3] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#3F2305]"
                      >
                        {aspect}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
