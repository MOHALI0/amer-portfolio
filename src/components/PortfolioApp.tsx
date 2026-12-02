"use client";

import React, { useState } from "react";
import { ArchitecturalProject } from "@/data/portfolio";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { SelectedWorks } from "./SelectedWorks";
import { AboutSection } from "./AboutSection";
import { SkillsSection } from "./SkillsSection";
import { ContactFooter } from "./ContactFooter";
import { ProjectModal } from "./ProjectModal";

/**
 * Interactive portfolio application coordinating section flow, case-study modals,
 * and direct drawing/render lightbox entry points.
 */
export function PortfolioApp() {
  const [selected, setSelected] = useState<{
    project: ArchitecturalProject;
    assetId?: string | null;
  } | null>(null);

  const handleSelectProject = (
    project: ArchitecturalProject,
    assetId?: string
  ) => {
    setSelected({ project, assetId: assetId ?? null });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#3F2305]">
      <Header />
      <main>
        <HeroSection onSelectProject={(p) => handleSelectProject(p)} />
        <SelectedWorks onSelectProject={handleSelectProject} />
        <AboutSection />
        <SkillsSection />
      </main>
      <ContactFooter />

      {selected && (
        <ProjectModal
          project={selected.project}
          initialAssetId={selected.assetId}
          onClose={() => setSelected(null)}
          onSwitchProject={(proj) => setSelected({ project: proj, assetId: null })}
        />
      )}
    </div>
  );
}
