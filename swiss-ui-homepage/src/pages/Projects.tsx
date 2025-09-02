import React from "react";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <main className="min-h-screen bg-white px-8 md:px-24 py-16">
      <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Example project cards, replace with dynamic data */}
        <ProjectCard title="Brand Refresh" description="A complete overhaul of visual identity for a fintech startup." ctaLabel="Learn More" />
        <ProjectCard title="Case Study: VC Pitch" description="Designed pitch decks for successful VC funding rounds." ctaLabel="Download PDF" />
      </section>
    </main>
  );
}
