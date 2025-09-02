import React from 'react';

const HeroSection: React.FC = () => {
    return (
        <div className="flex flex-col items-start justify-center h-screen bg-gray-100 p-10">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
                Elevate Your Business
            </h1>
            <p className="text-lg text-gray-600 mb-8">
                Discover innovative solutions tailored for HRs and VCs.
            </p>
            <a href="#explore" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition">
                Explore Now
            </a>
        </div>
    );
};

export default HeroSection;