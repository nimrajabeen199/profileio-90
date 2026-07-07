import React from 'react';
import { motion } from 'motion/react';
import { Download, Terminal, Mail, MapPin, Cloud, Award, Sparkles } from 'lucide-react';
import { personalInfo } from '../data';
import TerminalPanel from './TerminalPanel';

export default function Hero() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="home" className="pt-28 pb-20 md:pt-36 md:pb-28 px-6 overflow-hidden relative">
      {/* Background radial blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Bio and Action Buttons */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          {/* Status Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1.5 rounded-full text-cyan-400 text-xs font-semibold font-mono"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for Engineering Roles
          </motion.div>

          {/* Name & Title */}
          <div className="space-y-2">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl font-display font-extrabold text-slate-100 tracking-tight leading-none"
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-400 to-indigo-400 glow-cyan">{personalInfo.name}</span>
            </motion.h1>
            
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl font-sans font-medium text-slate-300 flex items-center gap-2 flex-wrap"
            >
              <span>{personalInfo.title}</span>
              <span className="text-cyan-500/50 hidden md:inline">•</span>
              <span className="text-cyan-400 text-lg flex items-center gap-1 font-mono"><Sparkles size={14} /> AI Agent Builder</span>
            </motion.h2>
          </div>

          {/* Intro Description */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-slate-400 text-base md:text-lg max-w-xl font-sans leading-relaxed font-light"
          >
            {personalInfo.summary}
          </motion.p>

          {/* Location & Metadata Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap items-center gap-y-2 gap-x-6 text-slate-400 text-xs font-mono py-1 border-y border-slate-800/60 max-w-lg"
          >
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-cyan-400" /> {personalInfo.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Cloud size={14} className="text-indigo-400" /> AWS Foundations
            </span>
            <span className="flex items-center gap-1.5">
              <Award size={14} className="text-teal-400" /> MCA VTU 91.1%
            </span>
          </motion.div>

          {/* Call to Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href={`mailto:${personalInfo.email}`}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold font-sans px-6 py-3 rounded-lg shadow-lg hover:shadow-cyan-500/20 transition flex items-center gap-2 text-sm cursor-pointer"
            >
              <Mail size={16} /> Get In Touch
            </a>
            
            <button
              onClick={handlePrint}
              className="bg-slate-900 border border-slate-700/60 text-slate-200 hover:border-cyan-400 hover:bg-slate-800 font-sans px-5 py-3 rounded-lg transition flex items-center gap-2 text-sm cursor-pointer"
            >
              <Download size={16} className="text-cyan-400" /> Print / Save CV
            </button>
          </motion.div>

          {/* Quick Metrics */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-3 gap-6 pt-6 max-w-md text-left"
          >
            <div>
              <div className="text-2xl md:text-3xl font-display font-extrabold text-cyan-400">91.1%</div>
              <div className="text-xs text-slate-500 font-mono mt-0.5">MCA CGPA (VTU)</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-display font-extrabold text-teal-400">15%</div>
              <div className="text-xs text-slate-500 font-mono mt-0.5">API Latency Redux</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-display font-extrabold text-indigo-400">Top 5%</div>
              <div className="text-xs text-slate-500 font-mono mt-0.5">Backend Alg. (Pro5)</div>
            </div>
          </motion.div>

        </div>

        {/* Right Side: Interactive Developer Terminal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-5"
        >
          <TerminalPanel />
        </motion.div>

      </div>
    </section>
  );
}
