import React from "react";
import TimelineCard from "../components/TimelineCard";

export default function Experience() {
  return (
    <main className="min-h-screen bg-white px-8 md:px-24 py-16">
      <section className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Example timeline cards, replace with dynamic data */}
        <TimelineCard role="Lead Designer" company="SwissTech" years="2021-2025" description="Led a team to deliver modern branding solutions." />
        <TimelineCard role="Brand Strategist" company="Apple" years="2018-2021" description="Developed brand strategies for global campaigns." />
      </section>
    </main>
  );
}
