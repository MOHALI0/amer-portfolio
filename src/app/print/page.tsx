import React from "react";
import {
  FOCUS_DISCIPLINES,
  PERSONAL_INFO,
  PROJECTS,
  SOFTWARE_SKILLS,
  ProjectAsset,
} from "@/data/portfolio";

export const metadata = {
  title: `${PERSONAL_INFO.name} — Print Monograph (A4 Landscape)`,
};

/** Helper to look up an asset by id inside a project. */
function assetById(projectIndex: number, id: string): ProjectAsset {
  const found = PROJECTS[projectIndex].assets.find((a) => a.id === id);
  if (!found) {
    throw new Error(`Missing portfolio asset ${id} in project ${projectIndex}`);
  }
  return found;
}

/** Shared architectural page footer bar with page folio and subtle registration details. */
function PageFolio({
  pageNumber,
  sectionLabel,
  dark = false,
}: {
  pageNumber: string;
  sectionLabel: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`absolute bottom-[8mm] left-[14mm] right-[14mm] flex items-center justify-between border-t pt-[2.5mm] text-[7.5pt] font-medium uppercase tracking-[0.22em] ${
        dark
          ? "border-[#DFD7BF]/30 text-[#DFD7BF]"
          : "border-[#DFD7BF] text-[#3F2305]/70"
      }`}
    >
      <span>{PERSONAL_INFO.name} — Architectural Portfolio</span>
      <span>{sectionLabel}</span>
      <span className="tabular-nums font-semibold">PAGE {pageNumber} / 09</span>
    </div>
  );
}

/** Crisp architectural plate card for 16:9 renders in PDF spreads. */
function RenderPlate({
  asset,
  code,
  imgHeightClass = "aspect-[16/9]",
  darkMatte = false,
  shortTitle,
}: {
  asset: ProjectAsset;
  code: string;
  imgHeightClass?: string;
  darkMatte?: boolean;
  shortTitle?: string;
}) {
  return (
    <div className="flex flex-col border border-[#DFD7BF] bg-[#F5F5F5] p-[2mm]">
      <div
        className={`flex w-full items-center justify-center overflow-hidden border border-[#DFD7BF]/60 ${
          darkMatte ? "bg-black" : "bg-[#F5F5F5]"
        } ${imgHeightClass}`}
      >
        <img
          src={asset.src}
          alt={asset.title}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="mt-[1.4mm] flex items-baseline justify-between gap-2 px-[0.5mm]">
        <span className="truncate text-[7.1pt] font-semibold text-[#3F2305]">
          {shortTitle ?? asset.title}
        </span>
        <span className="shrink-0 text-[6.3pt] font-medium uppercase tracking-[0.16em] text-[#3F2305]/65 tabular-nums">
          {code}
        </span>
      </div>
    </div>
  );
}

/** Crisp architectural drawing plate preserving exact CAD ratios with scale metadata. */
function DrawingPlate({
  asset,
  code,
  containerClass,
  lightMatte = true,
  shortTitle,
  hideScale = false,
}: {
  asset: ProjectAsset;
  code: string;
  containerClass: string;
  lightMatte?: boolean;
  shortTitle?: string;
  hideScale?: boolean;
}) {
  return (
    <div className="flex flex-col border border-[#DFD7BF] bg-[#F2EAD3]/60 p-[2mm]">
      <div className="mb-[1.2mm] flex items-center justify-between gap-2 text-[6.3pt] font-semibold uppercase tracking-[0.15em] text-[#3F2305]/80">
        <span className="truncate">
          {code} · {shortTitle ?? asset.title}
        </span>
        {!hideScale && (
          <span className="shrink-0 border border-[#DFD7BF] bg-[#F5F5F5] px-[1.6mm] py-[0.2mm] text-[#3F2305]">
            {asset.scale ?? "NTS"}
          </span>
        )}
      </div>
      <div
        className={`flex w-full items-center justify-center overflow-hidden border border-[#DFD7BF] p-[1.2mm] ${
          lightMatte ? "bg-white" : "bg-[#F5F5F5]"
        } ${containerClass}`}
      >
        <img
          src={asset.src}
          alt={asset.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>
    </div>
  );
}

/**
 * 9-Page A4 Landscape (297mm x 210mm) Architectural Monograph Print Template.
 * Rendered to `Amer_Saleh_Al_Sedran_Portfolio.pdf` via Headless Chrome.
 */
export default function PrintPortfolioPage() {
  const school = PROJECTS[0];
  const conf = PROJECTS[1];

  return (
    <div className="pdf-monograph-root flex min-h-screen flex-col items-center gap-6 py-8">
      {/* Screen-only hint banner */}
      <div className="no-print flex w-[297mm] items-center justify-between border border-[#3F2305] bg-[#F2EAD3] px-5 py-3 text-xs text-[#3F2305]">
        <span>
          <strong>A4 Landscape Print Monograph Preview</strong> — 9 Architectural
          Spreads (297mm × 210mm). Exported to{" "}
          <code>Amer_Saleh_Al_Sedran_Portfolio.pdf</code>.
        </span>
        <a
          href="/"
          className="bg-[#3F2305] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5F5F5]"
        >
          ← Back to Website
        </a>
      </div>

      {/* =====================================================================
          PAGE 1 — COVER PAGE
         ===================================================================== */}
      <section className="pdf-page bg-[#F5F5F5] p-[12mm] text-[#3F2305]">
        {/* Architectural Drafting Outer Frame */}
        <div className="arch-grid-bg relative flex h-full w-full flex-col justify-between border border-[#DFD7BF] bg-[#F2EAD3]/75 p-[12mm]">
          {/* Corner Crosshairs */}
          <span className="absolute -left-[2mm] -top-[2mm] h-[4mm] w-[4mm] border-l-2 border-t-2 border-[#3F2305]" />
          <span className="absolute -right-[2mm] -top-[2mm] h-[4mm] w-[4mm] border-r-2 border-t-2 border-[#3F2305]" />
          <span className="absolute -bottom-[2mm] -left-[2mm] h-[4mm] w-[4mm] border-b-2 border-l-2 border-[#3F2305]" />
          <span className="absolute -bottom-[2mm] -right-[2mm] h-[4mm] w-[4mm] border-b-2 border-r-2 border-[#3F2305]" />

          {/* Top Affiliation Strip */}
          <div className="flex items-center justify-between border-b border-[#DFD7BF] pb-[4mm] text-[8pt] font-semibold uppercase tracking-[0.26em] text-[#3F2305]/80">
            <span>{PERSONAL_INFO.institution}</span>
            <span className="tabular-nums">
              Academic ID: {PERSONAL_INFO.universityId} · Najran, Saudi Arabia
            </span>
          </div>

          {/* Centerpiece Monograph Title Block */}
          <div className="grid grid-cols-12 items-center gap-[10mm]">
            <div className="col-span-7">
              <div className="inline-flex items-center gap-3 border border-[#DFD7BF] bg-[#F5F5F5] px-[3.5mm] py-[1.5mm] text-[7.5pt] font-semibold uppercase tracking-[0.24em] text-[#3F2305]">
                <span>Architectural Portfolio</span>
                <span className="text-[#3F2305]/40">/</span>
                <span>Selected Works 2024–2026</span>
              </div>

              <h1 className="mt-[6mm] font-serif text-[46pt] font-semibold leading-[0.94] tracking-tight text-[#3F2305]">
                Amer Saleh
                <br />
                Al Sedran
              </h1>

              <div className="mt-[5mm] h-[1px] w-[48mm] bg-[#3F2305]" />

              <p className="mt-[5mm] max-w-[130mm] text-[10.5pt] font-medium leading-[1.6] tracking-wide text-[#3F2305]">
                {PERSONAL_INFO.headline}
              </p>

              <div className="mt-[7mm] grid grid-cols-2 gap-[4mm] border-t border-[#DFD7BF] pt-[4mm] text-[8pt]">
                <div>
                  <div className="text-[6.5pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/65">
                    01 / Educational Architecture
                  </div>
                  <div className="mt-[0.8mm] font-serif text-[12pt] font-semibold text-[#3F2305]">
                    AI in Najran — School Campus
                  </div>
                </div>
                <div>
                  <div className="text-[6.5pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/65">
                    02 / Civic &amp; Exhibition Architecture
                  </div>
                  <div className="mt-[0.8mm] font-serif text-[12pt] font-semibold text-[#3F2305]">
                    OMNI — Najran Conference Center
                  </div>
                </div>
              </div>
            </div>

            {/* Geometric Architectural Preview Composition */}
            <div className="col-span-5 flex flex-col gap-[3.5mm]">
              <div className="border border-[#DFD7BF] bg-[#F5F5F5] p-[2.5mm]">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={school.heroImage}
                    alt={school.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-[1.5mm] flex justify-between text-[6.5pt] font-semibold uppercase tracking-[0.18em] text-[#3F2305]/75">
                  <span>Project 01 — School Campus</span>
                  <span>pp. 03–05</span>
                </div>
              </div>

              <div className="border border-[#DFD7BF] bg-[#F5F5F5] p-[2.5mm]">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={conf.heroImage}
                    alt={conf.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-[1.5mm] flex justify-between text-[6.5pt] font-semibold uppercase tracking-[0.18em] text-[#3F2305]/75">
                  <span>Project 02 — Conference Center</span>
                  <span>pp. 06–08</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Monograph Seal */}
          <div className="flex items-end justify-between border-t border-[#DFD7BF] pt-[4mm]">
            <div className="flex items-center gap-[4mm]">
              <span className="flex h-[10mm] w-[10mm] items-center justify-center bg-[#3F2305] font-serif text-[13pt] font-semibold text-[#F5F5F5]">
                {PERSONAL_INFO.monogram}
              </span>
              <div className="text-[7.5pt] leading-[1.4] text-[#3F2305]/80">
                <div className="font-semibold uppercase tracking-[0.2em] text-[#3F2305]">
                  {PERSONAL_INFO.academicStanding}
                </div>
                <div>{PERSONAL_INFO.email} · LinkedIn Portfolio Archive</div>
              </div>
            </div>

            <div className="text-right text-[7pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
              A4 Landscape Architectural Monograph · Edition 2026
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PAGE 2 — TABLE OF CONTENTS & PROFILE / CV SPREAD
         ===================================================================== */}
      <section className="pdf-page bg-[#F5F5F5] px-[14mm] pb-[18mm] pt-[11mm] text-[#3F2305]">
        {/* Page Header */}
        <div className="mb-[5mm] flex items-end justify-between border-b border-[#DFD7BF] pb-[2.5mm]">
          <div>
            <span className="text-[7pt] font-semibold uppercase tracking-[0.24em] text-[#3F2305]/65">
              Folio Index &amp; Curriculum Vitae
            </span>
            <h2 className="mt-[0.8mm] font-serif text-[23pt] font-semibold leading-none text-[#3F2305]">
              Profile, Core Disciplines &amp; Monograph Contents
            </h2>
          </div>
          <span className="text-[7.5pt] font-medium uppercase tracking-[0.2em] text-[#3F2305]/75">
            {PERSONAL_INFO.institution}
          </span>
        </div>

        <div className="grid h-[153mm] grid-cols-12 gap-[7mm]">
          {/* Left Column: Bio + 4 Focus Areas */}
          <div className="col-span-6 flex flex-col justify-between gap-[3.5mm]">
            <div className="border border-[#DFD7BF] bg-[#F2EAD3] p-[4.5mm]">
              <div className="text-[7pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                Architect Statement
              </div>
              <p className="mt-[1.8mm] border-l-2 border-[#3F2305] pl-[3.5mm] text-[8.7pt] leading-[1.55] text-[#3F2305]">
                {PERSONAL_INFO.bio}
              </p>
              <div className="mt-[3mm] grid grid-cols-3 gap-[3mm] border-t border-[#DFD7BF] pt-[2.5mm] text-[7.3pt]">
                <div>
                  <span className="block text-[6.3pt] uppercase tracking-[0.18em] text-[#3F2305]/65">
                    Standing
                  </span>
                  <strong className="font-semibold">4th Year B.Arch</strong>
                </div>
                <div>
                  <span className="block text-[6.3pt] uppercase tracking-[0.18em] text-[#3F2305]/65">
                    University ID
                  </span>
                  <strong className="font-semibold tabular-nums">
                    {PERSONAL_INFO.universityId}
                  </strong>
                </div>
                <div>
                  <span className="block text-[6.3pt] uppercase tracking-[0.18em] text-[#3F2305]/65">
                    Location
                  </span>
                  <strong className="font-semibold">{PERSONAL_INFO.location}</strong>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-[2mm] text-[7pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                Core Architectural Focus Areas
              </div>
              <div className="grid grid-cols-2 gap-[2.8mm]">
                {FOCUS_DISCIPLINES.map((disc) => (
                  <div
                    key={disc.index}
                    className="border border-[#DFD7BF] bg-[#F5F5F5] p-[3mm]"
                  >
                    <div className="flex items-baseline justify-between gap-2 border-b border-[#DFD7BF]/60 pb-[1mm] text-[6.5pt] font-semibold text-[#3F2305]/70">
                      <span className="shrink-0 font-serif text-[11pt] text-[#3F2305]">
                        {disc.index}
                      </span>
                      <span className="truncate text-right uppercase tracking-[0.12em]">
                        {disc.index === "04" ? "Modeling, Light & Viz" : disc.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-[1.2mm] font-serif text-[11pt] font-semibold text-[#3F2305]">
                      {disc.title}
                    </h3>
                    <p className="mt-[0.8mm] text-[7pt] leading-[1.42] text-[#3F2305]/80">
                      {disc.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Table of Contents & Technical Toolchain */}
          <div className="col-span-6 flex flex-col justify-between gap-[3.5mm]">
            {/* TOC */}
            <div className="border border-[#DFD7BF] bg-[#F5F5F5] p-[4.5mm]">
              <div className="mb-[2.5mm] flex items-center justify-between border-b border-[#DFD7BF] pb-[1.8mm] text-[7pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/75">
                <span>Table of Contents</span>
                <span>Spread Index</span>
              </div>

              <div className="divide-y divide-[#DFD7BF]">
                <div className="flex items-baseline justify-between py-[1.8mm] text-[8.3pt]">
                  <div>
                    <span className="mr-2 font-serif font-semibold">00</span>
                    <span className="font-semibold">Cover, Profile &amp; Technical CV</span>
                  </div>
                  <span className="text-[7.3pt] font-semibold uppercase tracking-[0.16em] tabular-nums">
                    PP. 01 – 02
                  </span>
                </div>

                <div className="py-[2.2mm]">
                  <div className="flex items-baseline justify-between text-[8.8pt]">
                    <div>
                      <span className="mr-2 font-serif text-[11.5pt] font-semibold">
                        01
                      </span>
                      <strong className="font-semibold">{school.title}</strong>
                    </div>
                    <span className="text-[7.3pt] font-semibold uppercase tracking-[0.16em] tabular-nums">
                      PP. 03 – 05
                    </span>
                  </div>
                  <p className="mt-[0.8mm] pl-[6mm] text-[7.3pt] text-[#3F2305]/75">
                    {school.location} · Supervisor: {school.supervisor} · Site Plan
                    1:400, Ground Floor 1:200, Sections A–A / B–B, Elevations &amp; 12
                    Exterior Renders
                  </p>
                </div>

                <div className="py-[2.2mm]">
                  <div className="flex items-baseline justify-between text-[8.8pt]">
                    <div>
                      <span className="mr-2 font-serif text-[11.5pt] font-semibold">
                        02
                      </span>
                      <strong className="font-semibold">{conf.title}</strong>
                    </div>
                    <span className="text-[7.3pt] font-semibold uppercase tracking-[0.16em] tabular-nums">
                      PP. 06 – 08
                    </span>
                  </div>
                  <p className="mt-[0.8mm] pl-[6mm] text-[7.3pt] text-[#3F2305]/75">
                    {conf.location} · Supervisor: {conf.supervisor} · 4-Step Massing
                    Evolution, Axonometric, Ground Floor 1:200, Site Plan 1:400 &amp; 8
                    4K Renders
                  </p>
                </div>

                <div className="flex items-baseline justify-between py-[1.8mm] text-[8.3pt]">
                  <div>
                    <span className="mr-2 font-serif font-semibold">03</span>
                    <span className="font-semibold">Closing &amp; Contact Colophon</span>
                  </div>
                  <span className="text-[7.3pt] font-semibold uppercase tracking-[0.16em] tabular-nums">
                    P. 09
                  </span>
                </div>
              </div>
            </div>

            {/* Software & Technical Skills */}
            <div className="border border-[#DFD7BF] bg-[#F2EAD3] p-[4.5mm]">
              <div className="mb-[2.5mm] flex items-center justify-between border-b border-[#DFD7BF] pb-[1.8mm] text-[7pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/75">
                <span>Software &amp; Technical Proficiency</span>
                <span>BIM · 3D · Render · Editorial</span>
              </div>

              <div className="grid grid-cols-2 gap-[2.8mm]">
                {SOFTWARE_SKILLS.map((cat) => (
                  <div
                    key={cat.category}
                    className="border border-[#DFD7BF] bg-[#F5F5F5] p-[2.5mm]"
                  >
                    <div className="text-[6.2pt] font-semibold uppercase tracking-[0.18em] text-[#3F2305]/65">
                      {cat.code}
                    </div>
                    <div className="mt-[0.4mm] text-[7.8pt] font-semibold text-[#3F2305]">
                      {cat.category}
                    </div>
                    <div className="mt-[1mm] space-y-[0.7mm]">
                      {cat.tools.map((t) => (
                        <div
                          key={t.name}
                          className="flex items-baseline justify-between text-[6.8pt]"
                        >
                          <span className="font-medium text-[#3F2305]">{t.name}</span>
                          <span className="text-[#3F2305]/65">{t.proficiency}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <PageFolio pageNumber="02" sectionLabel="Table of Contents & Profile" />
      </section>

      {/* =====================================================================
          PAGE 3 — PROJECT 01: SCHOOL — OPENING, CONCEPT & HERO SPREAD
         ===================================================================== */}
      <section className="pdf-page bg-[#F2EAD3] px-[14mm] pb-[18mm] pt-[11mm] text-[#3F2305]">
        <div className="mb-[4mm] flex items-end justify-between border-b border-[#DFD7BF] pb-[2.5mm]">
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-[26pt] font-semibold leading-none tabular-nums">
              01
            </span>
            <div>
              <span className="text-[7pt] font-semibold uppercase tracking-[0.24em] text-[#3F2305]/70">
                {school.studioLabel} · {school.typology}
              </span>
              <h2 className="font-serif text-[21pt] font-semibold leading-tight text-[#3F2305]">
                {school.title}
              </h2>
            </div>
          </div>
          <span className="text-[7.5pt] font-medium uppercase tracking-[0.18em] text-[#3F2305]/75">
            Supervisor: {school.supervisor}
          </span>
        </div>

        <div className="grid h-[151mm] grid-cols-12 gap-[6mm]">
          {/* Left 5 Columns: Narrative + Datasheet */}
          <div className="col-span-5 flex flex-col justify-between gap-[3mm]">
            <div className="border border-[#DFD7BF] bg-[#F5F5F5] p-[4mm]">
              <div className="text-[6.8pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                Architectural Concept
              </div>
              <p className="mt-[1.5mm] text-[7.9pt] leading-[1.48] text-[#3F2305]/90">
                {school.conceptStatement}
              </p>

              <div className="mt-[2.8mm] border-t border-[#DFD7BF] pt-[2.2mm]">
                <div className="text-[6.8pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                  Environmental &amp; Climate Response
                </div>
                <p className="mt-[1.2mm] text-[7.7pt] leading-[1.46] text-[#3F2305]/85">
                  {school.environmentalResponse}
                </p>
              </div>
            </div>

            <div className="border border-[#DFD7BF] bg-[#F5F5F5] p-[3.8mm]">
              <div className="mb-[1.5mm] text-[6.8pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                Project Specifications
              </div>
              <dl className="divide-y divide-[#DFD7BF]">
                {school.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between gap-3 py-[1.1mm] text-[7.2pt]"
                  >
                    <dt className="font-semibold text-[#3F2305]/70">{spec.label}</dt>
                    <dd
                      className={`text-right ${
                        spec.isPlaceholder ? "italic text-[#3F2305]/65" : "font-medium"
                      }`}
                    >
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right 7 Columns: Hero Exterior + Secondary View + Site Context Map */}
          <div className="col-span-7 flex flex-col justify-between gap-[3.5mm]">
            <RenderPlate
              asset={assetById(0, "sch-r-04")}
              code="PLATE 01.01"
              imgHeightClass="aspect-[16/9]"
            />

            <div className="grid grid-cols-12 gap-[3.5mm]">
              <div className="col-span-6">
                <RenderPlate
                  asset={assetById(0, "sch-r-02")}
                  code="PLATE 01.02"
                  imgHeightClass="aspect-[16/9]"
                />
              </div>
              <div className="col-span-6">
                <DrawingPlate
                  asset={assetById(0, "sch-d-context")}
                  code="DWG 01.01"
                  shortTitle="Urban Context"
                  containerClass="h-[39.5mm]"
                />
              </div>
            </div>
          </div>
        </div>

        <PageFolio pageNumber="03" sectionLabel="Project 01 — AI in Najran School" />
      </section>

      {/* =====================================================================
          PAGE 4 — PROJECT 01: SCHOOL — PLANS, SITE PLAN, SECTIONS & ELEVATIONS
         ===================================================================== */}
      <section className="pdf-page bg-[#F5F5F5] px-[14mm] pb-[18mm] pt-[11mm] text-[#3F2305]">
        <div className="mb-[3.5mm] flex items-end justify-between border-b border-[#DFD7BF] pb-[2mm]">
          <div>
            <span className="text-[7pt] font-semibold uppercase tracking-[0.24em] text-[#3F2305]/70">
              Project 01 · Technical Architectural Plates
            </span>
            <h2 className="font-serif text-[19pt] font-semibold leading-tight text-[#3F2305]">
              Master Site Plan, Ground Floor Plan, Sections &amp; Elevations
            </h2>
          </div>
          <span className="text-[7.5pt] font-semibold uppercase tracking-[0.18em] text-[#3F2305]/75">
            CAD Documentation · Scales 1:200 &amp; 1:400
          </span>
        </div>

        <div className="flex h-[153mm] flex-col justify-between gap-[2.5mm]">
          {/* Top Row: Ground Floor Plan (7 cols) + Site Plan (5 cols) */}
          <div className="grid grid-cols-12 gap-[3.5mm]">
            <div className="col-span-7">
              <DrawingPlate
                asset={assetById(0, "sch-d-gf")}
                code="DWG 01.02"
                containerClass="h-[60mm]"
              />
            </div>
            <div className="col-span-5">
              <DrawingPlate
                asset={assetById(0, "sch-d-site")}
                code="DWG 01.03"
                containerClass="h-[60mm]"
                lightMatte={false}
              />
            </div>
          </div>

          {/* Middle Rows: Full-Width North Elevation & Section A-A */}
          <DrawingPlate
            asset={assetById(0, "sch-d-el-n")}
            code="DWG 01.04"
            containerClass="h-[15.5mm]"
          />
          <DrawingPlate
            asset={assetById(0, "sch-d-sec-aa")}
            code="DWG 01.05"
            containerClass="h-[15.5mm]"
          />

          {/* Bottom Row: Side Elevation & Section B-B */}
          <div className="grid grid-cols-12 gap-[3.5mm]">
            <div className="col-span-6">
              <DrawingPlate
                asset={assetById(0, "sch-d-el-s")}
                code="DWG 01.06"
                containerClass="h-[17.5mm]"
              />
            </div>
            <div className="col-span-6">
              <DrawingPlate
                asset={assetById(0, "sch-d-sec-bb")}
                code="DWG 01.07"
                containerClass="h-[17.5mm]"
              />
            </div>
          </div>
        </div>

        <PageFolio pageNumber="04" sectionLabel="Project 01 — Technical Drawings" />
      </section>

      {/* =====================================================================
          PAGE 5 — PROJECT 01: SCHOOL — COMPLETE 3D RENDER GALLERY
         ===================================================================== */}
      <section className="pdf-page bg-[#F2EAD3] px-[14mm] pb-[18mm] pt-[12mm] text-[#3F2305]">
        <div className="mb-[4mm] flex items-end justify-between border-b border-[#DFD7BF] pb-[2.5mm]">
          <div>
            <span className="text-[7pt] font-semibold uppercase tracking-[0.24em] text-[#3F2305]/70">
              Project 01 · Spatial Perspectives &amp; Campus Life
            </span>
            <h2 className="font-serif text-[20pt] font-semibold leading-tight text-[#3F2305]">
              3D Visualization &amp; Elevation Studies
            </h2>
          </div>
          <span className="text-[7.5pt] font-semibold uppercase tracking-[0.18em] text-[#3F2305]/75">
            Native 16:9 Architectural Plates (01.03 – 01.12)
          </span>
        </div>

        {/* 10 remaining School renders in crisp 4-col / 2-row + 2-col layout */}
        <div className="grid h-[158mm] grid-cols-4 gap-[3.5mm] content-between">
          <RenderPlate asset={assetById(0, "sch-r-01")} code="01.03" imgHeightClass="aspect-[16/9]" />
          <RenderPlate asset={assetById(0, "sch-r-03")} code="01.04" imgHeightClass="aspect-[16/9]" />
          <RenderPlate asset={assetById(0, "sch-r-05")} code="01.05" imgHeightClass="aspect-[16/9]" />
          <RenderPlate asset={assetById(0, "sch-r-06")} code="01.06" imgHeightClass="aspect-[16/9]" />

          <RenderPlate asset={assetById(0, "sch-r-07")} code="01.07" shortTitle="North Academic Wing" imgHeightClass="aspect-[16/9]" />
          <RenderPlate asset={assetById(0, "sch-r-11")} code="01.08" imgHeightClass="aspect-[16/9]" />
          <RenderPlate asset={assetById(0, "sch-r-12")} code="01.09" imgHeightClass="aspect-[16/9]" />
          <RenderPlate asset={assetById(0, "sch-r-08")} code="01.10" imgHeightClass="aspect-[16/9]" />

          <div className="col-span-2">
            <RenderPlate asset={assetById(0, "sch-r-09")} code="01.11" imgHeightClass="h-[50mm]" darkMatte />
          </div>
          <div className="col-span-2">
            <RenderPlate asset={assetById(0, "sch-r-10")} code="01.12" imgHeightClass="h-[50mm]" darkMatte />
          </div>
        </div>

        <PageFolio pageNumber="05" sectionLabel="Project 01 — 3D Perspectives" />
      </section>

      {/* =====================================================================
          PAGE 6 — PROJECT 02: CONFERENCE CENTER — CONCEPT, MASSING & HERO
         ===================================================================== */}
      <section className="pdf-page bg-[#F5F5F5] px-[14mm] pb-[18mm] pt-[11mm] text-[#3F2305]">
        <div className="mb-[4mm] flex items-end justify-between border-b border-[#DFD7BF] pb-[2.5mm]">
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-[26pt] font-semibold leading-none tabular-nums">
              02
            </span>
            <div>
              <span className="text-[7pt] font-semibold uppercase tracking-[0.24em] text-[#3F2305]/70">
                {conf.studioLabel} · {conf.typology}
              </span>
              <h2 className="font-serif text-[21pt] font-semibold leading-tight text-[#3F2305]">
                {conf.title}
              </h2>
            </div>
          </div>
          <span className="text-[7.5pt] font-medium uppercase tracking-[0.18em] text-[#3F2305]/75">
            Supervisor: {conf.supervisor}
          </span>
        </div>

        <div className="grid h-[151mm] grid-cols-12 gap-[6mm]">
          {/* Left 5 Columns: Narrative + Specifications */}
          <div className="col-span-5 flex flex-col justify-between gap-[2.8mm]">
            <div className="border border-[#DFD7BF] bg-[#F2EAD3] p-[3.8mm]">
              <div className="text-[6.8pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                Architectural Concept
              </div>
              <p className="mt-[1.4mm] text-[7.7pt] leading-[1.46] text-[#3F2305]/90">
                {conf.conceptStatement}
              </p>

              <div className="mt-[2.4mm] border-t border-[#DFD7BF] pt-[2mm]">
                <div className="text-[6.8pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                  Environmental &amp; Solar Strategy
                </div>
                <p className="mt-[1mm] text-[7.5pt] leading-[1.44] text-[#3F2305]/85">
                  {conf.environmentalResponse}
                </p>
              </div>
            </div>

            <div className="border border-[#DFD7BF] bg-[#F2EAD3] p-[3.6mm]">
              <div className="mb-[1.2mm] text-[6.8pt] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                Project Specifications
              </div>
              <dl className="divide-y divide-[#DFD7BF]">
                {conf.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between gap-2 py-[0.95mm] text-[7pt]"
                  >
                    <dt className="shrink-0 font-semibold text-[#3F2305]/70">{spec.label}</dt>
                    <dd
                      className={`text-right ${
                        spec.isPlaceholder ? "italic text-[#3F2305]/65" : "font-medium"
                      }`}
                    >
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right 7 Columns: Hero Render + Key Callout + 4-Step Massing + Context/Sun/Axon */}
          <div className="col-span-7 flex flex-col justify-between gap-[3mm]">
            <div className="grid grid-cols-12 gap-[3.5mm]">
              <div className="col-span-8">
                <RenderPlate
                  asset={assetById(1, "conf-r-02")}
                  code="PLATE 02.01"
                  imgHeightClass="aspect-[16/9]"
                />
              </div>
              <div className="col-span-4 flex flex-col justify-between border border-[#DFD7BF] bg-[#F2EAD3] p-[3mm]">
                <div>
                  <div className="text-[6.3pt] font-semibold uppercase tracking-[0.2em] text-[#3F2305]/70">
                    Spatial Datum
                  </div>
                  <div className="mt-[0.8mm] font-serif text-[13.5pt] font-semibold leading-tight text-[#3F2305]">
                    OMNI Civic Portal
                  </div>
                  <p className="mt-[1.2mm] text-[7pt] leading-[1.42] text-[#3F2305]/85">
                    Symmetrical landscaped arrival court leading into a 12.60m
                    high central exhibition forum with perimeter service loop.
                  </p>
                </div>
                <div className="border-t border-[#DFD7BF] pt-[1.5mm] text-[6.5pt] font-medium uppercase tracking-[0.14em] text-[#3F2305]/75">
                  Najran · May 2026
                </div>
              </div>
            </div>

            <DrawingPlate
              asset={assetById(1, "conf-d-massing")}
              code="DWG 02.01"
              containerClass="h-[32mm]"
            />

            <div className="grid grid-cols-12 gap-[3mm]">
              <div className="col-span-4">
                <DrawingPlate
                  asset={assetById(1, "conf-d-context")}
                  code="02.02"
                  shortTitle="Site Context"
                  hideScale
                  containerClass="h-[29.5mm]"
                />
              </div>
              <div className="col-span-3">
                <DrawingPlate
                  asset={assetById(1, "conf-d-sun")}
                  code="02.03"
                  shortTitle="Solar Path"
                  hideScale
                  containerClass="h-[29.5mm]"
                />
              </div>
              <div className="col-span-5">
                <DrawingPlate
                  asset={assetById(1, "conf-d-axon")}
                  code="02.04"
                  shortTitle="Axonometric Cutaway"
                  hideScale
                  containerClass="h-[29.5mm]"
                />
              </div>
            </div>
          </div>
        </div>

        <PageFolio pageNumber="06" sectionLabel="Project 02 — OMNI Conference Center" />
      </section>

      {/* =====================================================================
          PAGE 7 — PROJECT 02: CONFERENCE CENTER — PLANS, SECTIONS & ELEVATIONS
         ===================================================================== */}
      <section className="pdf-page bg-[#F2EAD3] px-[14mm] pb-[18mm] pt-[11mm] text-[#3F2305]">
        <div className="mb-[3.5mm] flex items-end justify-between border-b border-[#DFD7BF] pb-[2mm]">
          <div>
            <span className="text-[7pt] font-semibold uppercase tracking-[0.24em] text-[#3F2305]/70">
              Project 02 · Technical Architectural Plates
            </span>
            <h2 className="font-serif text-[19pt] font-semibold leading-tight text-[#3F2305]">
              Ground Floor Plan, Master Site Plan, Sections &amp; Elevations
            </h2>
          </div>
          <span className="text-[7.5pt] font-semibold uppercase tracking-[0.18em] text-[#3F2305]/75">
            Datum Levels 0.00m – +12.60m · Scales 1:200 &amp; 1:400
          </span>
        </div>

        <div className="flex h-[152mm] flex-col justify-between gap-[2.8mm]">
          {/* Top Row: Ground Floor 1:200 (7 cols) + Site Plan 1:400 (5 cols) */}
          <div className="grid grid-cols-12 gap-[3.5mm]">
            <div className="col-span-7">
              <DrawingPlate
                asset={assetById(1, "conf-d-gf")}
                code="DWG 02.05"
                containerClass="h-[78mm]"
              />
            </div>
            <div className="col-span-5">
              <DrawingPlate
                asset={assetById(1, "conf-d-site")}
                code="DWG 02.06"
                containerClass="h-[78mm]"
              />
            </div>
          </div>

          {/* Bottom Rows: Sections A-A, B-B & Elevations North, East */}
          <div className="grid grid-cols-12 gap-[3.5mm]">
            <div className="col-span-6">
              <DrawingPlate
                asset={assetById(1, "conf-d-el-n")}
                code="DWG 02.07"
                containerClass="h-[20.5mm]"
              />
            </div>
            <div className="col-span-6">
              <DrawingPlate
                asset={assetById(1, "conf-d-sec-aa")}
                code="DWG 02.08"
                containerClass="h-[20.5mm]"
              />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-[3.5mm]">
            <div className="col-span-5">
              <DrawingPlate
                asset={assetById(1, "conf-d-el-e")}
                code="DWG 02.09"
                containerClass="h-[20.5mm]"
              />
            </div>
            <div className="col-span-7">
              <DrawingPlate
                asset={assetById(1, "conf-d-sec-bb")}
                code="DWG 02.10"
                containerClass="h-[20.5mm]"
              />
            </div>
          </div>
        </div>

        <PageFolio pageNumber="07" sectionLabel="Project 02 — Technical Drawings" />
      </section>

      {/* =====================================================================
          PAGE 8 — PROJECT 02: CONFERENCE CENTER — 3D RENDER GALLERY
         ===================================================================== */}
      <section className="pdf-page bg-[#F5F5F5] px-[14mm] pb-[18mm] pt-[12mm] text-[#3F2305]">
        <div className="mb-[4mm] flex items-end justify-between border-b border-[#DFD7BF] pb-[2.5mm]">
          <div>
            <span className="text-[7pt] font-semibold uppercase tracking-[0.24em] text-[#3F2305]/70">
              Project 02 · Exterior Perspectives &amp; Massing Studies
            </span>
            <h2 className="font-serif text-[20pt] font-semibold leading-tight text-[#3F2305]">
              3D Visualization &amp; Elevation Plates
            </h2>
          </div>
          <span className="text-[7.5pt] font-semibold uppercase tracking-[0.18em] text-[#3F2305]/75">
            Native 16:9 Architectural Plates (02.02 – 02.08)
          </span>
        </div>

        {/* 7 remaining 4K renders in clean 3-column + 2-row architectural rhythm */}
        <div className="flex h-[158mm] flex-col justify-between gap-[3.5mm]">
          <div className="grid grid-cols-3 gap-[4mm]">
            <RenderPlate asset={assetById(1, "conf-r-06")} code="PLATE 02.02" imgHeightClass="aspect-[16/9]" />
            <RenderPlate asset={assetById(1, "conf-r-09")} code="PLATE 02.03" imgHeightClass="aspect-[16/9]" />
            <RenderPlate asset={assetById(1, "conf-r-03")} code="PLATE 02.04" imgHeightClass="aspect-[16/9]" />
          </div>

          <div className="grid grid-cols-4 gap-[4mm]">
            <RenderPlate asset={assetById(1, "conf-r-04")} code="02.05" shortTitle="Southwest Aerial" imgHeightClass="aspect-[16/9]" />
            <RenderPlate asset={assetById(1, "conf-r-05")} code="02.06" shortTitle="Rear Service Loop" imgHeightClass="aspect-[16/9]" />
            <RenderPlate asset={assetById(1, "conf-r-07")} code="02.07" shortTitle="North Elevation Study" imgHeightClass="aspect-[16/9]" darkMatte />
            <RenderPlate asset={assetById(1, "conf-r-08")} code="02.08" shortTitle="East Elevation Study" imgHeightClass="aspect-[16/9]" darkMatte />
          </div>

          {/* Spatial Strategy Summary Bar */}
          <div className="grid grid-cols-4 gap-[4mm] border border-[#DFD7BF] bg-[#F2EAD3] p-[3.5mm]">
            {conf.spatialStrategy.map((pt, i) => {
              const [title, ...desc] = pt.split(":");
              return (
                <div key={title} className="border-r border-[#DFD7BF] pr-[3mm] last:border-r-0 last:pr-0">
                  <div className="text-[6.5pt] font-semibold uppercase tracking-[0.18em] text-[#3F2305]/65">
                    0{i + 1} / Spatial Note
                  </div>
                  <div className="mt-[0.8mm] text-[7.5pt] font-semibold text-[#3F2305]">
                    {title}
                  </div>
                  <p className="mt-[0.8mm] text-[6.8pt] leading-[1.4] text-[#3F2305]/80">
                    {desc.join(":")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <PageFolio pageNumber="08" sectionLabel="Project 02 — 3D Perspectives" />
      </section>

      {/* =====================================================================
          PAGE 9 — BACK COVER / CONTACT
         ===================================================================== */}
      <section className="pdf-page bg-[#3F2305] p-[14mm] text-[#F5F5F5]">
        <div className="relative flex h-full w-full flex-col justify-between border border-[#DFD7BF]/30 p-[12mm]">
          {/* Corner Crosshairs in Muted Sand */}
          <span className="absolute -left-[1.5mm] -top-[1.5mm] h-[3.5mm] w-[3.5mm] border-l border-t border-[#F2EAD3]" />
          <span className="absolute -right-[1.5mm] -top-[1.5mm] h-[3.5mm] w-[3.5mm] border-r border-t border-[#F2EAD3]" />
          <span className="absolute -bottom-[1.5mm] -left-[1.5mm] h-[3.5mm] w-[3.5mm] border-b border-l border-[#F2EAD3]" />
          <span className="absolute -bottom-[1.5mm] -right-[1.5mm] h-[3.5mm] w-[3.5mm] border-b border-r border-[#F2EAD3]" />

          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-[#DFD7BF]/25 pb-[4mm] text-[8pt] font-semibold uppercase tracking-[0.26em] text-[#DFD7BF]">
            <span>Closing &amp; Contact</span>
            <span>{PERSONAL_INFO.portfolioEdition}</span>
          </div>

          {/* Central Contact Statement */}
          <div className="grid grid-cols-12 items-end gap-[12mm]">
            <div className="col-span-7">
              <div className="flex h-[14mm] w-[14mm] items-center justify-center border border-[#DFD7BF]/50 bg-[#F2EAD3] font-serif text-[18pt] font-semibold text-[#3F2305]">
                {PERSONAL_INFO.monogram}
              </div>

              <h2 className="mt-[6mm] font-serif text-[40pt] font-semibold leading-[0.98] text-[#F5F5F5]">
                Amer Saleh
                <br />
                Al Sedran
              </h2>

              <p className="mt-[4mm] max-w-[130mm] text-[10pt] leading-[1.6] text-[#F2EAD3]">
                {PERSONAL_INFO.headline}
              </p>

              <p className="mt-[4mm] max-w-[125mm] text-[8.5pt] leading-[1.6] text-[#F5F5F5]/80">
                Thank you for reviewing this architectural monograph. Available for
                architectural design internships, collaborative studio work, and
                3D visualization commissions.
              </p>
            </div>

            <div className="col-span-5 space-y-[4mm] border border-[#DFD7BF]/30 bg-[#F5F5F5]/5 p-[6mm]">
              <div className="border-b border-[#DFD7BF]/25 pb-[3mm]">
                <div className="text-[7pt] font-semibold uppercase tracking-[0.22em] text-[#DFD7BF]">
                  Email Address
                </div>
                <div className="mt-[1mm] text-[11pt] font-medium text-[#F5F5F5]">
                  {PERSONAL_INFO.email}
                </div>
              </div>

              <div className="border-b border-[#DFD7BF]/25 pb-[3mm]">
                <div className="text-[7pt] font-semibold uppercase tracking-[0.22em] text-[#DFD7BF]">
                  LinkedIn Profile
                </div>
                <div className="mt-[1mm] text-[9.5pt] font-medium text-[#F5F5F5]">
                  {PERSONAL_INFO.linkedinLabel}
                </div>
                <div className="mt-[0.5mm] break-all text-[7.5pt] text-[#DFD7BF]">
                  {PERSONAL_INFO.linkedinUrl}
                </div>
              </div>

              <div>
                <div className="text-[7pt] font-semibold uppercase tracking-[0.22em] text-[#DFD7BF]">
                  Academic Affiliation
                </div>
                <div className="mt-[1mm] text-[9.5pt] font-medium text-[#F5F5F5]">
                  {PERSONAL_INFO.institution}
                </div>
                <div className="mt-[0.5mm] text-[8pt] text-[#DFD7BF] tabular-nums">
                  Student ID: {PERSONAL_INFO.universityId} · {PERSONAL_INFO.location}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Colophon */}
          <div className="flex items-center justify-between border-t border-[#DFD7BF]/25 pt-[4mm] text-[7.5pt] uppercase tracking-[0.22em] text-[#DFD7BF]">
            <span>© 2026 {PERSONAL_INFO.name}</span>
            <span>PAGE 09 / 09 — END OF MONOGRAPH</span>
          </div>
        </div>
      </section>
    </div>
  );
}
