import React from "react";

export default function AchievementsCard() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Achievements</h3>
      <ul className="list-disc pl-5 text-gray-700">
        <li>Red Dot Design Award Winner</li>
        <li>Branding Lead for $100M VC Funded Startup</li>
        <li>Featured in Modern Branding Magazine</li>
      </ul>
    </div>
  );
}
