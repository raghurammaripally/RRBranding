import React from "react";
import TestimonialCard from "../components/TestimonialCard";

export default function Testimonials() {
  return (
    <main className="min-h-screen bg-white px-8 md:px-24 py-16">
      <section className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Example testimonial cards, replace with dynamic data */}
        <TestimonialCard name="Jane Doe" quote="A visionary in branding. Precision and clarity in every project." aside="Apple" />
        <TestimonialCard name="John Smith" quote="RR Branding elevated our company’s image to a new level." aside="SwissTech" />
      </section>
    </main>
  );
}
