import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects, otherProjects } from '../data';
import { Project } from '../types';
import { Sparkles, Server, Cpu, Database, Eye, ChevronDown, ChevronUp, CheckCircle, ExternalLink, Compass } from 'lucide-react';

export default function Projects() {
  const [activeTab, setActiveTab] = useState<'All' | 'AI' | 'Cloud' | 'Research'>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const categories = [
    { label: 'All Projects', value: 'All' as const },
    { label: 'AI & Agents', value: 'AI' as const },
    { label: 'Cloud Systems', value: 'Cloud' as const },
    { label: 'Research Publication', value: 'Research' as const },
  ];

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'AI': return <Sparkles className="text-cyan-400" size={14} />;
      case 'Cloud': return <Server className="text-indigo-400" size={14} />;
      case 'Research': return <Cpu className="text-purple-400" size={14} />;
      default: return <Database className="text-teal-400" size={14} />;
    }
  };

  return (
    <section id="projects" className="py-20 px-6 max-w-7xl mx-auto text-left">
      
      {/* Header */}
      <div className="space-y-4 mb-10">
        <div className="text-xs text-cyan-400 font-mono tracking-widest uppercase flex items-center gap-1.5">
          <Database size={14} /> Production Portfolio
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-100 tracking-tight">
          Key Projects & Scientific Research
        </h2>
        <p className="text-slate-400 text-sm max-w-2xl font-sans leading-relaxed">
          Explore a curated selection of full-stack AI, AWS-optimized cloud dashboards, deep learning mobile engines, and published academic research.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-800/60 pb-4">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => {
              setActiveTab(cat.value);
              setExpandedProjectId(null); // Close active architecture panels upon tab swap
            }}
            className={`text-xs px-4 py-2 rounded-full font-mono transition duration-200 cursor-pointer ${
              activeTab === cat.value
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                : 'bg-transparent text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((p: Project) => {
            const isExpanded = expandedProjectId === p.id;
            return (
              <motion.div
                key={p.id}
                id={`project-${p.id}`}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="bg-[#0b1329] border border-slate-800 rounded-xl overflow-hidden hover:border-cyan-500/30 transition duration-300 shadow-xl"
              >
                <div className="p-6 space-y-4">
                  {/* Category and Date Header */}
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="flex items-center gap-1 bg-slate-900 px-2.5 py-1 rounded text-slate-300 border border-slate-800">
                      {getCategoryIcon(p.category)} {p.category} System
                    </span>
                    <span className="text-slate-500">{p.date}</span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="font-display font-extrabold text-slate-100 text-lg md:text-xl tracking-tight hover:text-cyan-400 transition cursor-pointer">
                      {p.title}
                    </h3>
                    <p className="text-cyan-400 text-xs font-mono mt-1">{p.subtitle}</p>
                  </div>

                  {/* Main description */}
                  <p className="text-slate-400 text-xs leading-relaxed font-sans">{p.description}</p>

                  {/* Bullet points detailing technical feats */}
                  <ul className="space-y-2 pt-2 border-t border-slate-800/40">
                    {p.bullets.map((b, idx) => (
                      <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="text-cyan-500 mt-1 shrink-0">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Key achievement metrics */}
                  {p.metrics && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {p.metrics.map((metric, idx) => (
                        <span 
                          key={idx}
                          className="bg-teal-500/5 text-teal-400 border border-teal-500/20 text-[10px] px-2.5 py-1 rounded font-mono font-semibold"
                        >
                          ✓ {metric}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Tech stack Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {p.tags.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="bg-slate-900 text-slate-400 text-[10px] px-2 py-0.5 rounded border border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Interactive Architecture Panel Button */}
                  {p.architecture && (
                    <div className="pt-2">
                      <button
                        onClick={() => setExpandedProjectId(isExpanded ? null : p.id)}
                        className="w-full bg-[#101b38]/40 border border-slate-800 hover:border-cyan-500/30 text-xs font-mono text-slate-300 hover:text-cyan-400 py-2.5 rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Compass size={12} className={isExpanded ? 'rotate-180 transition' : ''} />
                        {isExpanded ? 'Hide Architecture Blueprint' : 'Inspect Architecture Blueprint'}
                        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                    </div>
                  )}
                </div>

                {/* Animated Expandable Architecture Flow */}
                <AnimatePresence>
                  {isExpanded && p.architecture && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bg-[#070c1a] border-t border-slate-800/80 overflow-hidden"
                    >
                      <div className="p-5 space-y-4">
                        <div className="text-[10px] text-cyan-400 font-mono uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
                          <Eye size={12} /> Live Flow Blueprint (Click to inspect steps)
                        </div>

                        {/* Custom Interactive flow chart */}
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-center">
                          {p.architecture.map((node, nIdx) => (
                            <React.Fragment key={nIdx}>
                              <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg shadow space-y-1 relative group hover:border-cyan-500/30 transition">
                                <span className="absolute -top-1.5 -left-1.5 w-4 h-4 bg-cyan-900/80 text-[9px] font-mono font-bold text-cyan-300 border border-cyan-500/40 rounded-full flex items-center justify-center">
                                  {nIdx + 1}
                                </span>
                                <div className="text-[11px] font-mono text-slate-200 font-semibold">{node}</div>
                              </div>
                              {nIdx < p.architecture.length - 1 && (
                                <div className="hidden sm:flex items-center justify-center text-slate-600 font-bold">
                                  →
                                </div>
                              )}
                            </React.Fragment>
                          ))}
                        </div>

                        <div className="text-[10px] text-slate-500 font-mono italic text-center pt-2">
                          Architecture diagrams simulate pipeline layers orchestrated dynamically.
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Other Projects Quick Panel */}
      <motion.div 
        layout
        className="mt-12 bg-[#0b1329]/60 border border-slate-800/80 rounded-xl p-6"
      >
        <h3 className="font-display font-bold text-slate-200 text-base mb-4 flex items-center gap-2">
          <CheckCircle size={16} className="text-cyan-400" /> Additional Projects & Microservices
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {otherProjects.map((title, idx) => (
            <div 
              key={idx}
              className="bg-[#0f1a35]/40 border border-slate-800/60 rounded-lg p-3.5 text-xs text-slate-300 font-mono flex items-center gap-2.5 hover:border-cyan-500/20 transition duration-300"
            >
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
              <span>{title}</span>
            </div>
          ))}
        </div>
      </motion.div>

    </section>
  );
}
