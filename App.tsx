import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import { ArrowUp, Cloud } from 'lucide-react';
import { personalInfo } from './data';

export default function App() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#060b16] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Navigation bar */}
      <Navbar />

      {/* Hero section containing the developer bio and terminal panel */}
      <Hero />

      {/* Interactive Skills Cross-Highlight map */}
      <Skills />

      {/* Curated portfolio projects & architecture flow analyzer */}
      <Projects />

      {/* Experience history timeline */}
      <Experience />

      {/* Certifications badges grid */}
      <Certifications />

      {/* Contact center & simulated mailing proxy */}
      <Contact />

      {/* Mini Footer */}
      <footer className="border-t border-slate-800/80 bg-[#040811] py-10 px-6 text-center relative">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-slate-500 text-xs">
          
          <div className="flex items-center gap-2 font-display font-bold text-slate-300 text-sm">
            <Cloud size={16} className="text-cyan-400" />
            <span>NIMRA JABEEN</span>
          </div>

          <div className="font-sans">
            © 2026 Nimra Jabeen. Engineered with React & Tailwind CSS. All rights reserved.
          </div>

          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1 hover:text-cyan-400 transition font-mono bg-slate-900 border border-slate-800 hover:border-cyan-500/20 px-3 py-1.5 rounded-full cursor-pointer"
          >
            Back to top <ArrowUp size={12} />
          </button>
        </div>
      </footer>

    </div>
  );
}

