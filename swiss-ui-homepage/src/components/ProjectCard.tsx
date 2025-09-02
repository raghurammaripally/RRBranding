import React from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  ctaLabel: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, ctaLabel }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col gap-4">
    <h3 className="text-lg font-bold text-gray-900">{title}</h3>
    <p className="text-gray-700">{description}</p>
    <button className="border border-gray-900 rounded-lg px-4 py-2 text-gray-900 bg-white hover:bg-gray-50 transition-all font-medium text-base shadow-sm">{ctaLabel}</button>
  </div>
);

export default ProjectCard;
