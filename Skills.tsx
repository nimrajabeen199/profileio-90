import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { skillCategories, projects, experiences } from '../data';
import { Code, Cloud, Layers, Cpu, Compass, Briefcase, Zap, AlertCircle } from 'lucide-react';

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  // Map skill categories to specific icons
  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'Languages': return <Code className="text-cyan-400" size={18} />;
      case 'Cloud & DevOps': return <Cloud className="text-indigo-400" size={18} />;
      case 'Frameworks & Web': return <Layers className="text-teal-400" size={18} />;
      case 'AI & Data Science': return <Cpu className="text-purple-400" size={18} />;
      default: return <Code className="text-slate-400" size={18} />;
    }
  };

  // Helper to find projects using this skill
  const getLinkedProjects = (skillName: string) => {
    const sNameLower = skillName.toLowerCase();
    return projects.filter(p => 
      p.tags.some(t => t.toLowerCase().includes(sNameLower)) ||
      p.subtitle.toLowerCase().includes(sNameLower)
    );
  };

  // Helper to find experience using this skill
  const getLinkedExperiences = (skillName: string) => {
    const sNameLower = skillName.toLowerCase();
    return experiences.filter(e => 
      e.skills.some(s => s.toLowerCase().includes(sNameLower)) ||
      e.role.toLowerCase().includes(sNameLower)
    );
  };

  const activeProjects = selectedSkill ? getLinkedProjects(selectedSkill) : [];
  const activeExperiences = selectedSkill ? getLinkedExperiences(selectedSkill) : [];

  return (
    <section id="skills" className="py-20 px-6 bg-[#090f1e]/50 border-y border-slate-800/40 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="text-left space-y-2">
            <div className="text-xs text-cyan-400 font-mono tracking-widest uppercase flex items-center gap-1.5">
              <Compass size={14} className="animate-spin-slow" /> Interactive Capability Grid
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-100 tracking-tight">
              Technical Stack & Skill Interconnect
            </h2>
            <p className="text-slate-400 text-sm max-w-xl font-sans">
              Click on any technical skill badge below to trace exactly where it was implemented in my engineering projects and professional career.
            </p>
          </div>
          {selectedSkill && (
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setSelectedSkill(null)}
              className="mt-4 md:mt-0 text-xs text-rose-400 hover:text-rose-300 border border-rose-500/20 bg-rose-500/5 px-3 py-1.5 rounded-full transition cursor-pointer self-start md:self-auto font-mono"
            >
              ✕ Reset Filter
            </motion.button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Skills Categories (8 columns on large screens) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((cat, idx) => (
              <div 
                key={idx} 
                className="bg-[#0b1329] border border-slate-800/60 rounded-xl p-5 hover:border-slate-700 transition duration-300 text-left"
              >
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-800/50">
                  {getCategoryIcon(cat.title)}
                  <h3 className="font-display font-bold text-slate-200 text-base">{cat.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => {
                    const isSelected = selectedSkill === skill.name;
                    const isAnySelected = selectedSkill !== null;
                    const isLinked = selectedSkill ? (getLinkedProjects(skill.name).length > 0 || getLinkedExperiences(skill.name).length > 0) : true;
                    
                    return (
                      <button
                        key={sIdx}
                        onClick={() => setSelectedSkill(isSelected ? null : skill.name)}
                        className={`text-xs px-3 py-2 rounded-lg font-mono transition-all duration-300 flex items-center justify-between gap-2 border cursor-pointer ${
                          isSelected
                            ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-md shadow-cyan-500/10 scale-105'
                            : isAnySelected
                            ? 'opacity-40 border-slate-800/40 bg-slate-900/40 text-slate-500'
                            : 'bg-[#101b38]/50 border-slate-800 hover:border-cyan-500/30 text-slate-300 hover:text-slate-100 hover:bg-[#132247]'
                        }`}
                      >
                        <span>{skill.name}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                          skill.level === 'Expert' 
                            ? 'bg-cyan-500/10 text-cyan-400' 
                            : skill.level === 'Advanced' 
                            ? 'bg-teal-500/10 text-teal-400' 
                            : 'bg-indigo-500/10 text-indigo-400'
                        }`}>
                          {skill.level}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right Side: Trace/Interconnections Viewer (4 columns on large screens) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-[#0b1329] border border-cyan-500/20 rounded-xl p-6 text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="font-display font-bold text-slate-200 text-lg mb-4 flex items-center gap-2">
                <Zap size={18} className="text-cyan-400" />
                Interconnect Trace
              </h3>

              <AnimatePresence mode="wait">
                {!selectedSkill ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center text-slate-500 space-y-2"
                  >
                    <div className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center mx-auto text-slate-400 animate-pulse">
                      ?
                    </div>
                    <p className="text-xs font-mono">No skill selected for query</p>
                    <p className="text-[11px] font-sans text-slate-500">Click any skill card on the left grid to verify her professional usage footprint.</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    {/* Header */}
                    <div>
                      <div className="text-[10px] text-cyan-400 font-mono uppercase tracking-widest">Active Query</div>
                      <div className="text-xl font-display font-extrabold text-slate-100">{selectedSkill}</div>
                    </div>

                    {/* Internships/Work footprint */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono text-slate-400 border-b border-slate-800 pb-1 flex items-center gap-1.5">
                        <Briefcase size={12} className="text-teal-400" /> Career Experience
                      </h4>
                      {activeExperiences.length === 0 ? (
                        <p className="text-xs text-slate-500 italic font-sans pl-1">Applied mostly in academic or custom production projects.</p>
                      ) : (
                        <div className="space-y-2">
                          {activeExperiences.map((exp, idx) => (
                            <div key={idx} className="bg-slate-900/60 rounded-lg p-3 border border-slate-800">
                              <div className="text-xs font-bold text-slate-200">{exp.role}</div>
                              <div className="text-[11px] font-mono text-cyan-400">{exp.company} | {exp.period}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Projects footprint */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono text-slate-400 border-b border-slate-800 pb-1 flex items-center gap-1.5">
                        <Code size={12} className="text-indigo-400" /> Key Projects Built
                      </h4>
                      {activeProjects.length === 0 ? (
                        <p className="text-xs text-slate-500 italic font-sans pl-1">Utilized in general scripting or specialized system design workflows.</p>
                      ) : (
                        <div className="space-y-2">
                          {activeProjects.map((p, idx) => (
                            <a 
                              key={idx} 
                              href={`#project-${p.id}`}
                              className="block bg-slate-900/60 hover:bg-slate-800/80 rounded-lg p-3 border border-slate-800 hover:border-cyan-500/20 transition group"
                            >
                              <div className="text-xs font-bold text-slate-200 group-hover:text-cyan-400 transition">{p.title}</div>
                              <div className="text-[11px] font-mono text-slate-500">{p.subtitle}</div>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="text-[11px] text-slate-500 font-mono flex items-center gap-1 bg-slate-950/40 p-2 rounded border border-slate-800/60">
                      <AlertCircle size={12} className="text-cyan-400 shrink-0" />
                      Trace output compiled dynamically from verified CV records.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
