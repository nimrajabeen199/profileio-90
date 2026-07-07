import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { personalInfo } from '../data';
import { Mail, Phone, MapPin, Send, Copy, Check, Linkedin, Github, MessageSquare, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [sendLogs, setSendLogs] = useState<string[]>([]);
  const [isSent, setIsSent] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);
    setSendLogs(['Initializing connection to local client...', 'Opening secure SMTP proxy tunnel...']);

    // Simulate system dispatch sequence
    setTimeout(() => {
      setSendLogs(prev => [...prev, 'Encoding transmission packets (SSL)...']);
    }, 600);

    setTimeout(() => {
      setSendLogs(prev => [...prev, 'Injecting telemetry payloads...']);
    }, 1200);

    setTimeout(() => {
      setSendLogs(prev => [...prev, `Message successfully dispatched from ${formData.email}!`]);
      setIsSending(false);
      setIsSent(true);
    }, 2000);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', message: '' });
    setIsSent(false);
    setSendLogs([]);
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-7xl mx-auto text-left relative">
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="space-y-4 mb-12">
        <div className="text-xs text-cyan-400 font-mono tracking-widest uppercase flex items-center gap-1.5">
          <MessageSquare size={14} /> Communication Center
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-100 tracking-tight">
          Establish Direct Contact
        </h2>
        <p className="text-slate-400 text-sm max-w-2xl font-sans leading-relaxed">
          Inquire about engineering opportunities, request specific system documentation reviews, or test the secure simulation messaging tunnel.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Contact Information Cards & Social Panels */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Email Card */}
          <div className="bg-[#0b1329] border border-slate-800 rounded-xl p-5 hover:border-cyan-500/20 transition duration-300 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-cyan-500/10 p-3 rounded-lg border border-cyan-500/25">
                <Mail className="text-cyan-400" size={20} />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Email Address</div>
                <a href={`mailto:${personalInfo.email}`} className="text-slate-200 text-sm font-sans font-semibold hover:text-cyan-400 transition break-all">
                  {personalInfo.email}
                </a>
              </div>
            </div>
            <button
              onClick={() => handleCopy(personalInfo.email, 'email')}
              className="text-slate-500 hover:text-cyan-400 p-2 rounded hover:bg-slate-900 transition"
              title="Copy Email"
            >
              {copiedField === 'email' ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
            </button>
          </div>

          {/* Phone Card */}
          <div className="bg-[#0b1329] border border-slate-800 rounded-xl p-5 hover:border-cyan-500/20 transition duration-300 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-teal-500/10 p-3 rounded-lg border border-teal-500/25">
                <Phone className="text-teal-400" size={20} />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Phone Line</div>
                <a href={`tel:${personalInfo.phone}`} className="text-slate-200 text-sm font-sans font-semibold hover:text-teal-400 transition">
                  {personalInfo.phone}
                </a>
              </div>
            </div>
            <button
              onClick={() => handleCopy(personalInfo.phone, 'phone')}
              className="text-slate-500 hover:text-teal-400 p-2 rounded hover:bg-slate-900 transition"
              title="Copy Phone"
            >
              {copiedField === 'phone' ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
            </button>
          </div>

          {/* Location Card */}
          <div className="bg-[#0b1329] border border-slate-800 rounded-xl p-5 hover:border-cyan-500/20 transition duration-300 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-indigo-500/10 p-3 rounded-lg border border-indigo-500/25">
                <MapPin className="text-indigo-400" size={20} />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Base Location</div>
                <div className="text-slate-200 text-sm font-sans font-semibold">
                  {personalInfo.location}
                </div>
              </div>
            </div>
            <span className="text-slate-600 text-xs font-mono">India Std</span>
          </div>

          {/* Social Links Panel */}
          <div className="bg-[#0b1329] border border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="font-display font-bold text-slate-200 text-sm border-b border-slate-800 pb-2">
              External Social Registries
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-lg p-3 text-center transition group flex items-center justify-center gap-2 text-xs text-slate-300 hover:text-cyan-400 font-mono"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-lg p-3 text-center transition group flex items-center justify-center gap-2 text-xs text-slate-300 hover:text-cyan-400 font-mono"
              >
                <Github size={16} /> GitHub
              </a>
            </div>
          </div>

        </div>

        {/* Right Side: Tunnel Message Simulator Form */}
        <div className="lg:col-span-7">
          <div className="bg-[#0b1329] border border-slate-800 rounded-xl p-6 shadow-2xl relative overflow-hidden">
            
            {/* Header Form Bar */}
            <div className="border-b border-slate-800 pb-4 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Secure Messaging Node</span>
              </div>
              <span className="text-xs font-mono text-slate-500">Status: Active</span>
            </div>

            <AnimatePresence mode="wait">
              {isSent ? (
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-400 animate-bounce">
                    <ShieldCheck size={28} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display font-extrabold text-slate-200 text-lg">Message Encrypted & Transmitted</h3>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto font-sans">
                      Thank you! Your simulated message has been captured in local diagnostics successfully. To reach me instantly, please use my personal email.
                    </p>
                  </div>
                  <button
                    onClick={resetForm}
                    className="mt-4 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 px-4 py-2 rounded-lg text-xs font-mono transition cursor-pointer"
                  >
                    ✕ Compose New Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSendMessage}
                  className="space-y-4 text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        disabled={isSending}
                        className="w-full bg-[#101b38]/40 border border-slate-800 focus:border-cyan-500 rounded-lg p-3 text-xs text-slate-200 font-sans outline-none transition placeholder-slate-600 focus:ring-1 focus:ring-cyan-500/30"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Your Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="johndoe@example.com"
                        disabled={isSending}
                        className="w-full bg-[#101b38]/40 border border-slate-800 focus:border-cyan-500 rounded-lg p-3 text-xs text-slate-200 font-sans outline-none transition placeholder-slate-600 focus:ring-1 focus:ring-cyan-500/30"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Your Message</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Nimra, let's connect on a cloud systems architecture review..."
                      disabled={isSending}
                      className="w-full bg-[#101b38]/40 border border-slate-800 focus:border-cyan-500 rounded-lg p-3 text-xs text-slate-200 font-sans outline-none transition placeholder-slate-600 focus:ring-1 focus:ring-cyan-500/30 resize-none"
                    />
                  </div>

                  {/* Simulator Terminal logs for great visual polish */}
                  {isSending && (
                    <div className="bg-slate-950 p-3 rounded-lg border border-cyan-500/20 font-mono text-[11px] text-cyan-400 space-y-1">
                      {sendLogs.map((log, lIdx) => (
                        <div key={lIdx} className="flex items-center gap-1.5">
                          <span className="text-teal-500 shrink-0">&gt;</span>
                          <span>{log}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:bg-cyan-700/50 text-slate-950 font-semibold font-sans py-3 rounded-lg transition flex items-center justify-center gap-2 text-xs cursor-pointer shadow-lg hover:shadow-cyan-500/10"
                  >
                    <Send size={14} /> {isSending ? 'Transmitting Data...' : 'Dispatch Simulated Message'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
}
