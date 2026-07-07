import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, CornerDownLeft, Play, RefreshCw, CheckCircle2 } from 'lucide-react';
import { personalInfo, skillCategories, projects, experiences, certifications } from '../data';

interface TerminalLine {
  type: 'input' | 'output' | 'error' | 'success';
  text: string;
}

export default function TerminalPanel() {
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: 'output', text: 'Welcome to NIMRA_JABEEN_OS v1.0.0' },
    { type: 'output', text: 'Type "help" or click one of the interactive commands below to explore.' },
  ]);
  const [inputVal, setInputVal] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const commandShortcuts = [
    { label: 'help', cmd: 'help', desc: 'List commands' },
    { label: 'about.md', cmd: 'cat about.md', desc: 'Read bio' },
    { label: 'skills.json', cmd: 'cat skills.json', desc: 'Inspect stack' },
    { label: 'ls projects/', cmd: 'ls projects/', desc: 'List key projects' },
    { label: 'check_rankings.py', cmd: 'python check_rankings.py', desc: 'View elite ranks' },
  ];

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleExecuteCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    const newLines: TerminalLine[] = [
      { type: 'input', text: `guest@nimra-jabeen:~$ ${cmdStr}` }
    ];

    if (trimmed === 'help') {
      newLines.push(
        { type: 'output', text: 'Available commands:' },
        { type: 'output', text: '  cat about.md          - Read professional overview' },
        { type: 'output', text: '  cat skills.json       - View comprehensive tech stack' },
        { type: 'output', text: '  ls projects/          - List her engineering projects' },
        { type: 'output', text: '  cat experience.txt    - View career timeline' },
        { type: 'output', text: '  python check_rankings.py  - Check professional ranks & certifications' },
        { type: 'output', text: '  cat contacts.conf     - Get email, phone, social links' },
        { type: 'output', text: '  clear                 - Clean the terminal window' }
      );
    } else if (trimmed === 'cat about.md') {
      newLines.push({ type: 'output', text: personalInfo.summary });
    } else if (trimmed === 'cat skills.json') {
      skillCategories.forEach(cat => {
        newLines.push({ type: 'success', text: `[${cat.title}]` });
        const skillList = cat.skills.map(s => `${s.name} (${s.level})`).join(', ');
        newLines.push({ type: 'output', text: `  ${skillList}` });
      });
    } else if (trimmed === 'ls projects/' || trimmed === 'ls projects' || trimmed === 'projects') {
      newLines.push({ type: 'output', text: 'Directory list: 4 items found' });
      projects.forEach(p => {
        newLines.push({ type: 'success', text: `  📄 ${p.id}.md  -  ${p.title} (${p.date})` });
        newLines.push({ type: 'output', text: `     Tech: ${p.subtitle}` });
      });
      newLines.push({ type: 'output', text: 'Tip: Use "cat projects/<id>.md" to inspect. e.g. "cat projects/ai-interview.md"' });
    } else if (trimmed.startsWith('cat projects/')) {
      const projId = trimmed.replace('cat projects/', '').replace('.md', '').trim();
      const match = projects.find(p => p.id === projId);
      if (match) {
        newLines.push(
          { type: 'success', text: `=== ${match.title} (${match.date}) ===` },
          { type: 'output', text: match.description },
          { type: 'output', text: 'Key details:' }
        );
        match.bullets.forEach(b => {
          newLines.push({ type: 'output', text: `  • ${b}` });
        });
        newLines.push({ type: 'success', text: `  Tags: ${match.tags.join(', ')}` });
      } else {
        newLines.push({ type: 'error', text: `Error: File "projects/${projId}.md" not found. Type "ls projects/" to view valid files.` });
      }
    } else if (trimmed === 'cat experience.txt' || trimmed === 'experience') {
      experiences.forEach(exp => {
        newLines.push(
          { type: 'success', text: `${exp.role} @ ${exp.company} (${exp.period})` },
          { type: 'output', text: `  Location: ${exp.location}` }
        );
        exp.bullets.forEach(b => {
          newLines.push({ type: 'output', text: `  • ${b}` });
        });
        newLines.push({ type: 'output', text: '' });
      });
    } else if (trimmed === 'python check_rankings.py' || trimmed === 'python check_rankings' || trimmed === 'rankings') {
      newLines.push({ type: 'success', text: 'Executing python script: check_rankings.py...' });
      newLines.push({ type: 'success', text: '✔ Compiling algorithmic performance... Done' });
      
      const ranks = certifications.filter(c => c.type === 'Ranking');
      ranks.forEach(r => {
        newLines.push({ type: 'output', text: `⭐ ${r.name} (Issued by: ${r.issuer})` });
        if (r.details) newLines.push({ type: 'output', text: `   Detail: ${r.details}` });
      });

      newLines.push({ type: 'success', text: '✔ Fetching cloud certifications... Done' });
      const cloud = certifications.filter(c => c.type === 'AWS/Cloud');
      cloud.forEach(c => {
        newLines.push({ type: 'output', text: `☁️ ${c.name} - Verified` });
      });
    } else if (trimmed === 'cat contacts.conf' || trimmed === 'contact') {
      newLines.push(
        { type: 'output', text: '=== Nimra Jabeen Contact Registry ===' },
        { type: 'success', text: `  Email:    ${personalInfo.email}` },
        { type: 'success', text: `  Phone:    ${personalInfo.phone}` },
        { type: 'success', text: `  Location: ${personalInfo.location}` },
        { type: 'output', text: `  GitHub:   github.com/nimrajabeen (Click interactive icon)` },
        { type: 'output', text: `  LinkedIn: linkedin.com/in/nimra-jabeen (Click interactive icon)` }
      );
    } else if (trimmed === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    } else {
      newLines.push({
        type: 'error',
        text: `Command "${cmdStr}" not recognized. Type "help" to see available options.`
      });
    }

    setHistory(prev => [...prev, ...newLines]);
    setInputVal('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleExecuteCommand(inputVal);
    }
  };

  return (
    <div className="w-full bg-[#0a0f1d] border border-cyan-500/30 rounded-xl overflow-hidden shadow-2xl font-mono text-sm">
      {/* Header Bar */}
      <div className="bg-[#0f172a] px-4 py-3 flex items-center justify-between border-b border-cyan-500/20">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-gray-400 text-xs ml-2 flex items-center gap-1">
            <Terminal size={14} className="text-cyan-400" /> nimra_jabeen_terminal
          </span>
        </div>
        <button 
          onClick={() => {
            setHistory([
              { type: 'output', text: 'Terminal output flushed and restarted successfully.' },
              { type: 'output', text: 'Type "help" to get started.' }
            ]);
          }}
          className="text-gray-400 hover:text-cyan-400 p-1 rounded hover:bg-slate-800 transition"
          title="Reset Terminal"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {/* Shortcuts */}
      <div className="bg-[#0b1329] px-4 py-2 border-b border-cyan-500/10 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-cyan-400 font-semibold flex items-center gap-1">
          <Play size={10} /> Quick Commands:
        </span>
        {commandShortcuts.map((sc, i) => (
          <button
            key={i}
            onClick={() => handleExecuteCommand(sc.cmd)}
            className="bg-slate-900 border border-slate-700/50 hover:border-cyan-500/50 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 px-2 py-0.5 rounded transition cursor-pointer text-[11px]"
            title={sc.desc}
          >
            {sc.label}
          </button>
        ))}
      </div>

      {/* Terminal Area */}
      <div className="p-4 h-64 overflow-y-auto space-y-2 text-left">
        {history.map((line, i) => (
          <div
            key={i}
            className={`whitespace-pre-wrap leading-relaxed ${
              line.type === 'input'
                ? 'text-cyan-400'
                : line.type === 'error'
                ? 'text-rose-400 font-medium'
                : line.type === 'success'
                ? 'text-teal-400 font-medium'
                : 'text-slate-300'
            }`}
          >
            {line.text}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Input Form */}
      <div className="bg-[#0d1527] px-4 py-3 border-t border-cyan-500/20 flex items-center gap-2">
        <span className="text-teal-400 font-bold shrink-0">guest@nimra-jabeen:~$</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder='Type a command (e.g. "cat about.md") or click a quick tag...'
          className="bg-transparent text-slate-100 flex-grow outline-none border-none text-sm placeholder-slate-600 focus:ring-0"
        />
        <button
          onClick={() => handleExecuteCommand(inputVal)}
          className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 p-1.5 rounded transition"
        >
          <CornerDownLeft size={16} />
        </button>
      </div>
    </div>
  );
}
