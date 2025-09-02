import React from "react";

interface TimelineCardProps {
  role: string;
  company: string;
  years: string;
  description: string;
}

const TimelineCard: React.FC<TimelineCardProps> = ({ role, company, years, description }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col gap-2">
    <h3 className="text-lg font-bold text-gray-900">{role}</h3>
    <span className="text-gray-500 text-sm">{company} &mdash; {years}</span>
    <p className="text-gray-700 mt-2">{description}</p>
  </div>
);

export default TimelineCard;
