"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Moon,
  RotateCcw,
  Sun,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { ProjectAsset } from "@/data/portfolio";

interface LightboxViewerProps {
  assets: ProjectAsset[];
  initialIndex: number;
  projectTitle: string;
  onClose: () => void;
}

/**
 * Interactive high-resolution zoom & pan lightbox viewer tailored for architectural
 * plans, sections, elevations, and 3D renders without aspect-ratio distortion.
 */
export function LightboxViewer({
  assets,
  initialIndex,
  projectTitle,
  onClose,
}: LightboxViewerProps) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [darkCanvas, setDarkCanvas] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const current = assets[index];

  // Auto-select paper tone based on whether asset is a white-ground CAD drawing or dark plate
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setDarkCanvas(current.category === "render" && current.subCategory.includes("Elevation"));
  }, [index, current.category, current.subCategory]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % assets.length);
      if (e.key === "ArrowLeft")
        setIndex((i) => (i - 1 + assets.length) % assets.length);
      if (e.key === "+" || e.key === "=")
        setZoom((z) => Math.min(4, Number((z + 0.5).toFixed(2))));
      if (e.key === "-")
        setZoom((z) => {
          const next = Math.max(1, Number((z - 0.5).toFixed(2)));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [assets.length, onClose]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || zoom <= 1) return;
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    });
  };

  const handlePointerUp = () => setIsDragging(false);

  const handleZoomIn = () =>
    setZoom((z) => Math.min(4, Number((z + 0.5).toFixed(2))));

  const handleZoomOut = () =>
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.5).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });

  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Inspecting ${current.title}`}
      className="fixed inset-0 z-[60] flex flex-col bg-[#3F2305]/95 text-[#F5F5F5]"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFD7BF]/25 px-5 py-3.5">
        <div className="flex items-center gap-4">
          <span className="border border-[#DFD7BF]/40 bg-[#F2EAD3]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F2EAD3] tabular-nums">
            {index + 1} / {assets.length}
          </span>
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#DFD7BF]">
              {projectTitle} · {current.subCategory}
              {current.scale ? ` · ${current.scale}` : ""}
            </div>
            <div className="font-serif text-lg font-medium text-[#F5F5F5]">
              {current.title}
            </div>
          </div>
        </div>

        {/* Zoom & Canvas Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= 1}
            title="Zoom out (-)"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#DFD7BF]/30 text-[#F5F5F5] transition-colors hover:bg-[#F2EAD3]/15 disabled:opacity-40"
          >
            <ZoomOut className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <span className="min-w-[54px] text-center text-xs font-medium tabular-nums text-[#F2EAD3]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= 4}
            title="Zoom in (+)"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#DFD7BF]/30 text-[#F5F5F5] transition-colors hover:bg-[#F2EAD3]/15 disabled:opacity-40"
          >
            <ZoomIn className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => (z === 1 ? 2.2 : 1))}
            title="Toggle 220% drawing detail zoom"
            className="hidden items-center gap-1.5 border border-[#DFD7BF]/30 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-[#F5F5F5] hover:bg-[#F2EAD3]/15 sm:inline-flex"
          >
            <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{zoom > 1 ? "Fit View" : "Detail 220%"}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="Reset zoom and pan"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#DFD7BF]/30 text-[#F5F5F5] transition-colors hover:bg-[#F2EAD3]/15"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => setDarkCanvas((v) => !v)}
            title="Toggle light/dark backdrop"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#DFD7BF]/30 text-[#F5F5F5] transition-colors hover:bg-[#F2EAD3]/15"
          >
            {darkCanvas ? (
              <Sun className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="ml-2 inline-flex h-9 items-center gap-1.5 border border-[#F5F5F5] bg-[#F5F5F5] px-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#3F2305] hover:bg-[#F2EAD3]"
          >
            <X className="h-4 w-4" strokeWidth={2} />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>
      </div>

      {/* Main Inspection Viewport */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8">
        {/* Previous Button */}
        <button
          type="button"
          onClick={() => setIndex((i) => (i - 1 + assets.length) % assets.length)}
          aria-label="Previous plate"
          className="absolute left-3 top-1/2 z-20 -translate-y-1/2 border border-[#DFD7BF]/40 bg-[#3F2305]/85 p-3 text-[#F5F5F5] transition-colors hover:bg-[#F2EAD3] hover:text-[#3F2305]"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>

        {/* Image Stage */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onDoubleClick={() => {
            if (zoom > 1) {
              handleReset();
            } else {
              setZoom(2.2);
            }
          }}
          className={`flex h-full w-full items-center justify-center overflow-hidden border border-[#DFD7BF]/30 transition-colors ${
            darkCanvas ? "bg-[#19120B]" : "bg-[#F5F5F5]"
          } ${zoom > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"}`}
        >
          <img
            src={current.src}
            alt={current.title}
            draggable={false}
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            }}
            className="max-h-full max-w-full select-none object-contain p-3 transition-transform duration-150 ease-out"
          />
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % assets.length)}
          aria-label="Next plate"
          className="absolute right-3 top-1/2 z-20 -translate-y-1/2 border border-[#DFD7BF]/40 bg-[#3F2305]/85 p-3 text-[#F5F5F5] transition-colors hover:bg-[#F2EAD3] hover:text-[#3F2305]"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      {/* Caption & Instruction Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DFD7BF]/25 px-6 py-3 text-xs text-[#F2EAD3]">
        <p className="max-w-3xl leading-relaxed">{current.caption}</p>
        <span className="text-[10px] uppercase tracking-[0.18em] text-[#DFD7BF]">
          Double-click or use +/- to zoom · Drag to pan · Source: {current.originalFile}
        </span>
      </div>
    </div>
  );
}
