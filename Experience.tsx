import React from 'react';
import { motion } from 'motion/react';
import { experiences, educationHistory } from '../data';
import { Briefcase, GraduationCap, MapPin, Calendar, TrendingUp, Sparkles } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 bg-[#090f1e]/50 border-t border-slate-800/40 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="space-y-4 mb-16 text-center">
          <div className="text-xs text-cyan-400 font-mono tracking-widest uppercase flex items-center justify-center gap-1.5">
            <TrendingUp size={14} /> Career Evolution
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-100 tracking-tight">
            Professional Experience & Academic Foundation
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans">
            A track record of streamlining developer workflows, provisioning optimized cloud infrastructures, and maintaining high academic excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Column 1: Professional Experience */}
          <div className="space-y-8 text-left">
            <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3 mb-6">
              <div className="bg-cyan-500/10 p-2 rounded-lg border border-cyan-500/20">
                <Briefcase className="text-cyan-400" size={18} />
              </div>
              <h3 className="text-xl font-display font-extrabold text-slate-100">
                Work Internships
              </h3>
            </div>

            <div className="space-y-8 relative pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-0.5 before:bg-slate-800">
              {experiences.map((exp, idx) => (
                <div key={exp.id} className="relative space-y-3">
                  
                  {/* Timeline dot */}
                  <span className="absolute -left-[23px] top-1.5 w-3 h-3 rounded-full bg-cyan-400 border-2 border-[#090f1e] ring-4 ring-cyan-500/10" />

                  {/* Header metadata */}
                  <div>
                    <h4 className="text-base md:text-lg font-display font-extrabold text-slate-200">
                      {exp.role}
                    </h4>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-cyan-400 mt-1">
                      <span className="font-semibold text-slate-300">{exp.company}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <Calendar size={12} /> {exp.period}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <MapPin size={12} /> {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Bullet description with bold values */}
                  <ul className="space-y-2 text-xs text-slate-400 leading-relaxed font-sans">
                    {exp.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="text-cyan-500 mt-1.5 shrink-0">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Metrics sub-panel */}
                  <div className="flex gap-4 pt-1.5">
                    {exp.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-lg">
                        <div className="text-xs font-mono font-bold text-cyan-400">{m.value}</div>
                        <div className="text-[9px] text-slate-500 uppercase tracking-wider font-mono mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tech applied tags */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {exp.skills.map((s, sIdx) => (
                      <span key={sIdx} className="bg-slate-900/40 text-[10px] px-2 py-0.5 text-slate-400 font-mono rounded border border-slate-800/80">
                        {s}
                      </span>
                    ))}
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Academic History */}
          <div className="space-y-8 text-left">
            <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3 mb-6">
              <div className="bg-indigo-500/10 p-2 rounded-lg border border-indigo-500/20">
                <GraduationCap className="text-indigo-400" size={18} />
              </div>
              <h3 className="text-xl font-display font-extrabold text-slate-100">
                Education
              </h3>
            </div>

            <div className="space-y-8 relative pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-0.5 before:bg-slate-800">
              {educationHistory.map((edu, idx) => (
                <div key={idx} className="relative space-y-2">
                  
                  {/* Timeline dot */}
                  <span className="absolute -left-[23px] top-1.5 w-3 h-3 rounded-full bg-indigo-400 border-2 border-[#090f1e] ring-4 ring-indigo-500/10" />

                  {/* Institution details */}
                  <div>
                    <h4 className="text-base md:text-lg font-display font-extrabold text-slate-200">
                      {edu.degree}
                    </h4>
                    <div className="text-xs font-mono text-indigo-400 font-semibold mt-1">
                      {edu.institution}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-mono">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {edu.period}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><MapPin size={12} /> {edu.location}</span>
                  </div>

                  {/* Academic Merits Card */}
                  <div className="bg-indigo-950/20 border border-indigo-500/15 rounded-xl p-4 mt-2">
                    <div className="text-slate-300 text-xs font-mono flex items-center gap-1.5">
                      <Sparkles size={12} className="text-indigo-400" /> Academic Achievements
                    </div>
                    <div className="text-base font-display font-bold text-indigo-300 mt-1">
                      {edu.score}
                    </div>
                    {edu.degree.includes('MCA') && (
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                        Coursework included advanced database management (SQL/NoSQL), system design paradigms, enterprise cloud solutions, and algorithms.
                      </p>
                    )}
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
