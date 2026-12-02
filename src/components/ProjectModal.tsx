"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Maximize2,
  Ruler,
  X,
} from "lucide-react";
import {
  ArchitecturalProject,
  ProjectAsset,
  PROJECTS,
} from "@/data/portfolio";
import { LightboxViewer } from "./LightboxViewer";

interface ProjectModalProps {
  project: ArchitecturalProject;
  initialAssetId?: string | null;
  onClose: () => void;
  onSwitchProject: (project: ArchitecturalProject) => void;
}

type FilterTab = "all" | "render" | "drawing";

/**
 * Full architectural case-study modal displaying project metadata, concept narrative,
 * spatial strategies, and separate galleries for 3D Renders and Architectural Drawings/Plans
 * with integrated zoomable Lightbox inspection.
 */
export function ProjectModal({
  project,
  initialAssetId,
  onClose,
  onSwitchProject,
}: ProjectModalProps) {
  const [filter, setFilter] = useState<FilterTab>("all");
  const [lightboxState, setLightboxState] = useState<{
    list: ProjectAsset[];
    index: number;
  } | null>(null);

  const renders = useMemo(
    () => project.assets.filter((a) => a.category === "render"),
    [project.assets]
  );
  const drawings = useMemo(
    () => project.assets.filter((a) => a.category === "drawing"),
    [project.assets]
  );

  // Lock page scrolling while modal is mounted
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Open specific asset in lightbox if requested directly
  useEffect(() => {
    if (!initialAssetId) return;
    const idx = project.assets.findIndex((a) => a.id === initialAssetId);
    if (idx !== -1) {
      setLightboxState({ list: project.assets, index: idx });
    }
  }, [initialAssetId, project.assets]);

  // Close modal on Escape when lightbox is closed
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !lightboxState) onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [lightboxState, onClose]);

  const otherProject =
    PROJECTS.find((p) => p.id !== project.id) ?? PROJECTS[0];

  const openLightbox = (list: ProjectAsset[], index: number) => {
    setLightboxState({ list, index });
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} Architectural Case Study`}
        className="fixed inset-0 z-50 overflow-y-auto bg-[#3F2305]/70 backdrop-blur-sm"
      >
        <div className="mx-auto my-4 max-w-6xl border border-[#DFD7BF] bg-[#F5F5F5] shadow-2xl sm:my-8">
          {/* Sticky Modal Header */}
          <div className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-[#DFD7BF] bg-[#F2EAD3] px-6 py-4 lg:px-8">
            <div className="flex items-center gap-4">
              <span className="flex h-9 w-9 items-center justify-center bg-[#3F2305] font-serif text-lg font-semibold text-[#F5F5F5]">
                {project.number}
              </span>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/75">
                  {project.studioLabel} · {project.typology}
                </div>
                <h2 className="font-serif text-2xl font-semibold text-[#3F2305] sm:text-3xl">
                  {project.title}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onSwitchProject(otherProject)}
                className="hidden items-center gap-2 border border-[#DFD7BF] bg-[#F5F5F5] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#3F2305] transition-colors hover:border-[#3F2305] sm:inline-flex"
              >
                <span>Switch to Project {otherProject.number}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center gap-1.5 bg-[#3F2305] px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:bg-[#3F2305]/90"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* Hero Showcase Strip */}
          <div className="border-b border-[#DFD7BF] bg-[#F5F5F5] p-6 lg:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Main Hero Image */}
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => openLightbox(renders, 0)}
                  className="group relative block w-full overflow-hidden border border-[#DFD7BF] bg-[#F2EAD3] p-2 text-left"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                  </div>
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-[#3F2305]/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F5F5F5]">
                    <Maximize2 className="h-3 w-3" />
                    <span>Zoom View</span>
                  </span>
                </button>
                <p className="mt-2.5 text-[11px] uppercase tracking-[0.18em] text-[#3F2305]/70">
                  {project.subtitle}
                </p>
              </div>

              {/* Project Technical Metadata & Specifications */}
              <div className="flex flex-col justify-between border border-[#DFD7BF] bg-[#F2EAD3] p-5 lg:col-span-5">
                <div>
                  <div className="mb-3 flex items-center justify-between border-b border-[#DFD7BF] pb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/75">
                    <span className="flex items-center gap-1.5">
                      <Compass className="h-3.5 w-3.5" />
                      <span>Architectural Datasheet</span>
                    </span>
                    <span>Supervisor: {project.supervisor}</span>
                  </div>

                  <dl className="divide-y divide-[#DFD7BF]">
                    <div className="flex items-baseline justify-between gap-4 py-2 text-xs">
                      <dt className="font-semibold uppercase tracking-[0.14em] text-[#3F2305]/70">
                        Academic Term
                      </dt>
                      <dd className="text-right font-medium text-[#3F2305]">
                        {project.academicYear}
                      </dd>
                    </div>
                    {project.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-baseline justify-between gap-4 py-2 text-xs"
                      >
                        <dt className="shrink-0 font-semibold uppercase tracking-[0.14em] text-[#3F2305]/70">
                          {spec.label}
                        </dt>
                        <dd
                          className={`text-right ${
                            spec.isPlaceholder
                              ? "italic text-[#3F2305]/65"
                              : "font-medium text-[#3F2305]"
                          }`}
                        >
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-4 border-t border-[#DFD7BF] pt-3 text-[11px] text-[#3F2305]/75">
                  Archive contains{" "}
                  <strong className="font-semibold text-[#3F2305]">
                    {renders.length} 3D Renders
                  </strong>{" "}
                  &amp;{" "}
                  <strong className="font-semibold text-[#3F2305]">
                    {drawings.length} Architectural Drawings / Diagrams
                  </strong>
                  .
                </div>
              </div>
            </div>

            {/* Concept Statement & Spatial Strategy */}
            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#DFD7BF] pt-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                  01 / Concept Narrative
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#3F2305]">
                  Architectural Thesis &amp; Form
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3F2305]/85">
                  {project.conceptStatement}
                </p>

                <div className="mt-5 border border-[#DFD7BF] bg-[#F2EAD3]/70 p-4">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3F2305]">
                    Environmental &amp; Climate Response
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3F2305]/85">
                    {project.environmentalResponse}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                  02 / Programmatic &amp; Spatial Strategy
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#3F2305]">
                  Circulation, Zoning &amp; Tectonics
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.spatialStrategy.map((point, idx) => {
                    const [heading, ...rest] = point.split(":");
                    return (
                      <div
                        key={heading}
                        className="border border-[#DFD7BF] bg-[#F2EAD3]/50 p-4"
                      >
                        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3F2305]/65">
                          <span>Strategy 0{idx + 1}</span>
                          <span>+</span>
                        </div>
                        <h4 className="mt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#3F2305]">
                          {heading}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#3F2305]/80">
                          {rest.join(":")}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Gallery Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFD7BF] bg-[#F2EAD3] px-6 py-4 lg:px-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#3F2305]">
              <Ruler className="h-4 w-4" strokeWidth={1.75} />
              <span>Visual Documentation Plates</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: `All Plates (${project.assets.length})` },
                { key: "drawing", label: `Drawings & Plans (${drawings.length})` },
                { key: "render", label: `3D Renders (${renders.length})` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key as FilterTab)}
                  className={`border px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                    filter === tab.key
                      ? "border-[#3F2305] bg-[#3F2305] text-[#F5F5F5]"
                      : "border-[#DFD7BF] bg-[#F5F5F5] text-[#3F2305] hover:border-[#3F2305]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Section A: Architectural Drawings, Floor Plans, Sections & Diagrams */}
          {(filter === "all" || filter === "drawing") && (
            <div className="border-b border-[#DFD7BF] bg-[#F5F5F5] p-6 lg:p-8">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#DFD7BF] pb-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                    Technical Plates — Click Any Drawing to Zoom
                  </span>
                  <h3 className="mt-1 font-serif text-3xl font-semibold text-[#3F2305]">
                    Architectural Drawings, Plans &amp; Diagrams
                  </h3>
                </div>
                <span className="text-xs text-[#3F2305]/75">
                  Original aspect ratios preserved · Drag &amp; zoom up to 400%
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {drawings.map((asset, idx) => {
                  const isWide = asset.width / asset.height > 2.4;
                  return (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => openLightbox(drawings, idx)}
                      className={`group flex flex-col border border-[#DFD7BF] bg-[#F2EAD3] p-4 text-left transition-colors hover:border-[#3F2305] ${
                        isWide || asset.subCategory === "Floor Plan"
                          ? "md:col-span-2"
                          : ""
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3F2305]/75">
                        <span>
                          DWG {String(idx + 1).padStart(2, "0")} · {asset.subCategory}
                        </span>
                        <span className="border border-[#DFD7BF] bg-[#F5F5F5] px-2 py-0.5 text-[#3F2305]">
                          {asset.scale ?? "Scale NTS"}
                        </span>
                      </div>

                      {/* Matte preserves 100% of drawing lines with zero cropping */}
                      <div
                        className={`relative flex w-full items-center justify-center overflow-hidden border border-[#DFD7BF] p-3 ${
                          asset.lightGround ? "bg-white" : "bg-[#F5F5F5]"
                        }`}
                      >
                        <img
                          src={asset.src}
                          alt={asset.title}
                          style={{
                            aspectRatio: `${asset.width} / ${asset.height}`,
                          }}
                          className="max-h-[420px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                        />
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 border border-[#DFD7BF] bg-[#3F2305] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F5F5F5] opacity-90 transition-opacity group-hover:opacity-100">
                          <Maximize2 className="h-3 w-3" />
                          <span>Inspect</span>
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-xl font-semibold text-[#3F2305]">
                          {asset.title}
                        </h4>
                        <span className="text-[10px] uppercase tracking-[0.16em] text-[#3F2305]/60">
                          {asset.originalFile}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#3F2305]/80">
                        {asset.caption}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section B: 3D Renders & Exterior Perspectives */}
          {(filter === "all" || filter === "render") && (
            <div className="bg-[#F2EAD3]/45 p-6 lg:p-8">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#DFD7BF] pb-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3F2305]/70">
                    Visualization Gallery
                  </span>
                  <h3 className="mt-1 font-serif text-3xl font-semibold text-[#3F2305]">
                    3D Renders &amp; Atmospheric Perspectives
                  </h3>
                </div>
                <span className="text-xs text-[#3F2305]/75">
                  All {renders.length} renders at native 16:9 aspect ratio
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {renders.map((asset, idx) => (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => openLightbox(renders, idx)}
                    className="group flex flex-col border border-[#DFD7BF] bg-[#F5F5F5] p-3 text-left transition-colors hover:border-[#3F2305]"
                  >
                    <div className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3F2305]/70">
                      <span>RND {String(idx + 1).padStart(2, "0")}</span>
                      <span>{asset.subCategory}</span>
                    </div>

                    <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#DFD7BF] bg-[#19120B]">
                      <img
                        src={asset.src}
                        alt={asset.title}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>

                    <h4 className="mt-3 font-serif text-lg font-semibold text-[#3F2305]">
                      {asset.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#3F2305]/75">
                      {asset.caption}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Modal Bottom Navigation Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DFD7BF] bg-[#F2EAD3] px-6 py-4 lg:px-8">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3F2305] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Portfolio Index</span>
            </button>

            <button
              type="button"
              onClick={() => onSwitchProject(otherProject)}
              className="inline-flex items-center gap-2 bg-[#3F2305] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:bg-[#3F2305]/90"
            >
              <span>Next Project: {otherProject.number} — {otherProject.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Zoom Overlay */}
      {lightboxState && (
        <LightboxViewer
          assets={lightboxState.list}
          initialIndex={lightboxState.index}
          projectTitle={project.title}
          onClose={() => setLightboxState(null)}
        />
      )}
    </>
  );
}
