import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { certifications } from '../data';
import { Award, ShieldCheck, Cpu, Briefcase, Bookmark, Star, Sparkles } from 'lucide-react';

export default function Certifications() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Ranking' | 'AWS/Cloud' | 'Job Simulation' | 'Technical' | 'Professional'>('All');

  const filterTabs = [
    { label: 'All Badges', value: 'All' as const },
    { label: 'Elite Rankings', value: 'Ranking' as const },
    { label: 'AWS & Cloud', value: 'AWS/Cloud' as const },
    { label: 'Job Simulations', value: 'Job Simulation' as const },
    { label: 'Technical Credentials', value: 'Technical' as const },
  ];

  const filteredCerts = activeFilter === 'All'
    ? certifications
    : certifications.filter(c => c.type === activeFilter);

  const getBadgeStyle = (type: string) => {
    switch (type) {
      case 'Ranking':
        return {
          bg: 'bg-amber-500/5',
          border: 'border-amber-500/20 hover:border-amber-500/50',
          text: 'text-amber-400',
          icon: <Star className="text-amber-400" size={18} />
        };
      case 'AWS/Cloud':
        return {
          bg: 'bg-cyan-500/5',
          border: 'border-cyan-500/20 hover:border-cyan-500/50',
          text: 'text-cyan-400',
          icon: <ShieldCheck className="text-cyan-400" size={18} />
        };
      case 'Job Simulation':
        return {
          bg: 'bg-indigo-500/5',
          border: 'border-indigo-500/20 hover:border-indigo-500/50',
          text: 'text-indigo-400',
          icon: <Briefcase className="text-indigo-400" size={18} />
        };
      case 'Technical':
        return {
          bg: 'bg-teal-500/5',
          border: 'border-teal-500/20 hover:border-teal-500/50',
          text: 'text-teal-400',
          icon: <Cpu className="text-teal-400" size={18} />
        };
      default:
        return {
          bg: 'bg-slate-500/5',
          border: 'border-slate-800 hover:border-slate-700',
          text: 'text-slate-400',
          icon: <Bookmark className="text-slate-400" size={18} />
        };
    }
  };

  return (
    <section id="certifications" className="py-20 px-6 max-w-7xl mx-auto text-left relative">
      <div className="absolute top-1/3 right-1/10 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="space-y-4 mb-10">
        <div className="text-xs text-cyan-400 font-mono tracking-widest uppercase flex items-center gap-1.5">
          <Award size={14} /> Professional Credentials
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-100 tracking-tight">
          Verifications, Certifications & Rankings
        </h2>
        <p className="text-slate-400 text-sm max-w-2xl font-sans leading-relaxed">
          A list of elite algorithm standings, global cloud training, technical course-credits, and verified corporate simulations simulating technology risk and backend optimization.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-800/60 pb-4">
        {filterTabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveFilter(tab.value)}
            className={`text-xs px-4 py-2 rounded-full font-mono transition duration-200 cursor-pointer ${
              activeFilter === tab.value
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                : 'bg-transparent text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredCerts.map((cert, idx) => {
            const badge = getBadgeStyle(cert.type);
            return (
              <motion.div
                key={cert.name}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className={`${badge.bg} border ${badge.border} rounded-xl p-5 hover:shadow-lg transition duration-300 flex flex-col justify-between`}
              >
                <div className="space-y-3">
                  {/* Badge Row */}
                  <div className="flex items-center justify-between">
                    <span className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                      {badge.icon}
                    </span>
                    <span className={`text-[10px] font-mono uppercase tracking-wider ${badge.text} font-bold`}>
                      {cert.type}
                    </span>
                  </div>

                  {/* Cert Title & Issuer */}
                  <div>
                    <h3 className="font-display font-bold text-slate-100 text-sm md:text-base leading-snug">
                      {cert.name}
                    </h3>
                    <p className="text-slate-500 text-xs font-mono mt-1">Issued by: {cert.issuer}</p>
                  </div>

                  {/* Details */}
                  {cert.details && (
                    <p className="text-slate-400 text-xs leading-relaxed font-sans">{cert.details}</p>
                  )}
                </div>

                <div className="pt-4 flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-slate-800/40 mt-4">
                  <span className="flex items-center gap-1">
                    <Sparkles size={10} className="text-cyan-400" /> Secure Verification
                  </span>
                  <span>100% Certified</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

    </section>
  );
}
