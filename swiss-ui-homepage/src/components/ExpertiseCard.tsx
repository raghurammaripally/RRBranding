import React from "react";

export default function ExpertiseCard() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Expertise</h3>
      <ul className="list-disc pl-5 text-gray-700">
        <li>Brand Strategy</li>
        <li>Visual Identity</li>
        <li>UI/UX Design</li>
        <li>Pitch Decks</li>
      </ul>
    </div>
  );
}
