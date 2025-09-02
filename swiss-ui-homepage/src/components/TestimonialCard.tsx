import React from "react";

interface TestimonialCardProps {
  name: string;
  quote: string;
  aside: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, quote, aside }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col gap-2">
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-lg font-bold text-gray-900">{name}</h3>
      <span className="text-gray-500 text-sm">{aside}</span>
    </div>
    <blockquote className="text-gray-700 italic">“{quote}”</blockquote>
  </div>
);

export default TestimonialCard;
