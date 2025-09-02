import React from 'react';
import HeroSection from '../components/HeroSection';

const Home: React.FC = () => {
    return (
        <div className="flex flex-col items-start justify-center min-h-screen p-8 bg-gray-50">
                        <main className="min-h-screen bg-white flex flex-col justify-center items-start px-8 md:px-24 py-16">
                            <section className="max-w-3xl w-full">
                                <h1 className="text-left font-sans text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-8 tracking-tight">
                                    RR Branding: Precision for the 21st Century
                                </h1>
                                <p className="text-left text-lg md:text-2xl text-gray-600 mb-12 font-light">
                                    Elevate your brand with Swiss-inspired clarity, modernism, and intention. Crafted for HRs and VCs seeking distinction and impact.
                                </p>
                                <a
                                    href="#profile"
                                    className="inline-block px-8 py-4 border border-gray-300 rounded-lg text-gray-900 bg-white hover:bg-gray-50 transition-all font-medium text-lg shadow-sm"
                                >
                                    Explore the Brand
                                </a>
                            </section>
                        </main>
        </div>
    );
};

export default Home;