import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';

const App: React.FC = () => {
  return (
    <Router>
      <nav className="w-full px-8 md:px-24 py-6 flex items-center justify-between bg-white border-b border-gray-200 mb-8">
        <div className="font-bold text-xl text-gray-900 tracking-tight">RR Branding</div>
        <div className="flex gap-6 text-lg">
          <Link to="/" className="text-gray-700 hover:text-gray-900 transition">Home</Link>
          <Link to="/profile" className="text-gray-700 hover:text-gray-900 transition">Profile</Link>
          <Link to="/experience" className="text-gray-700 hover:text-gray-900 transition">Experience</Link>
          <Link to="/projects" className="text-gray-700 hover:text-gray-900 transition">Projects</Link>
          <Link to="/testimonials" className="text-gray-700 hover:text-gray-900 transition">Testimonials</Link>
          <Link to="/contact" className="text-gray-700 hover:text-gray-900 transition">Contact</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
};

export default App;