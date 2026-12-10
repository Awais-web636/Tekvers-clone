import type { Metadata } from "next";
import { caseStudies } from "@/data/case-studies";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Production software shipped for real clients — ERP, web platforms, mobile apps, AI and cloud systems.",
};

export default function ProjectsPage() {
  return (
    <div className="tv-page">
      <div className="tv-header-spacer" aria-hidden="true" />
      <div className="tv-container">
        <header className="tv-page__head">
          <p className="tv-eyebrow">Portfolio · {caseStudies.length} projects</p>
          <h1 id="projects-heading" className="tv-page__title">Selected work</h1>
          <p className="tv-page__lede">Production software shipped for real clients — ERP, web platforms, mobile apps, AI and cloud systems. Each case study covers the business context, the challenge, our approach and the measurable impact after go-live.</p>
        </header>
        <ProjectsGrid items={caseStudies} />
      </div>
      <CtaBand />
    </div>
  );
}
