import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Linkedin, Github, Send, CheckCircle, Loader2 } from 'lucide-react';
import { personalInfo } from '../data';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const contactCards = [
    { icon: Mail, label: personalInfo.email, subtitle: 'Drop me a line', href: `mailto:${personalInfo.email}`, color: 'var(--j-violet)' },
    { icon: Linkedin, label: 'LinkedIn Profile', subtitle: 'Connect with me', href: personalInfo.linkedin, color: 'var(--j-cyan)' },
    { icon: Github, label: personalInfo.github, subtitle: 'Check my repos', href: `https://github.com/${personalInfo.github}`, color: 'var(--j-amber)' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setErrorMsg('All fields are required.');
      setStatus('error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setErrorMsg('Please enter a valid email.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus('success');
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setStatus('idle');
    setErrorMsg('');
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: '0.75rem',
    border: '1px solid rgba(139,92,246,0.12)',
    background: 'rgba(5,5,16,0.6)',
    color: 'var(--j-text)',
    fontSize: '0.875rem',
    fontFamily: '"Fira Code", monospace',
    outline: 'none',
    transition: 'border-color 0.3s, box-shadow 0.3s',
  };

  return (
    <div className="journey-section relative">
      <div className="nebula nebula-violet" style={{ width: '350px', height: '350px', top: '-80px', left: '-100px', opacity: 0.15 }} />
      <div className="nebula nebula-cyan" style={{ width: '300px', height: '300px', bottom: '-80px', right: '-80px', opacity: 0.12 }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div className="chapter-marker" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          Chapter 06 — Transmission
        </motion.div>
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
          <span className="gradient-text">Get In Touch</span>
        </motion.h2>
        <motion.p className="text-sm mb-10" style={{ color: 'var(--j-text-muted)' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          Ready to collaborate? Send a transmission.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left — Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {contactCards.map((card, i) => (
              <motion.a
                key={card.label}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-5 flex items-center gap-4 no-underline block"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 6 }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${card.color}20` }}>
                  <card.icon size={20} style={{ color: card.color }} />
                </div>
                <div>
                  <div className="text-sm font-medium" style={{ color: 'var(--j-text)' }}>{card.label}</div>
                  <div className="text-xs" style={{ color: 'var(--j-text-dim)' }}>{card.subtitle}</div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Right — Terminal Contact Form */}
          <motion.div className="lg:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}>
            <div className="glass-card overflow-hidden">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-5 py-3" style={{ background: 'rgba(10,10,25,0.6)', borderBottom: '1px solid rgba(139,92,246,0.08)' }}>
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-2 text-[11px] font-mono" style={{ color: 'var(--j-text-dim)' }}>transmission_terminal</span>
              </div>

              <div className="p-5 md:p-6">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="success"
                      className="text-center py-12"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    >
                      <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                        style={{ background: 'rgba(16,185,129,0.15)' }}>
                        <CheckCircle size={32} style={{ color: 'var(--j-emerald)' }} />
                      </div>
                      <h3 className="text-xl font-display font-bold gradient-text mb-2">Transmission Received!</h3>
                      <p className="text-sm mb-6" style={{ color: 'var(--j-text-muted)' }}>I'll get back to you as soon as possible.</p>
                      <button onClick={resetForm}
                        className="px-5 py-2 rounded-xl text-sm font-medium cursor-pointer border-none"
                        style={{ background: 'linear-gradient(135deg, var(--j-violet), var(--j-cyan))', color: 'white' }}>
                        Send Another
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      {[
                        { key: 'name', label: '> sender_name:', type: 'text', placeholder: 'Your name' },
                        { key: 'email', label: '> sender_email:', type: 'email', placeholder: 'your@email.com' },
                        { key: 'subject', label: '> subject:', type: 'text', placeholder: 'What\'s this about?' },
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-xs font-mono mb-1.5" style={{ color: 'var(--j-cyan)' }}>{field.label}</label>
                          <input
                            type={field.type}
                            value={formData[field.key as keyof FormData]}
                            onChange={(e) => setFormData(prev => ({ ...prev, [field.key]: e.target.value }))}
                            placeholder={field.placeholder}
                            style={inputStyle}
                            onFocus={(e) => { e.target.style.borderColor = 'rgba(139,92,246,0.5)'; e.target.style.boxShadow = '0 0 12px rgba(139,92,246,0.15)'; }}
                            onBlur={(e) => { e.target.style.borderColor = 'rgba(139,92,246,0.12)'; e.target.style.boxShadow = 'none'; }}
                          />
                        </div>
                      ))}
                      <div>
                        <label className="block text-xs font-mono mb-1.5" style={{ color: 'var(--j-cyan)' }}>{'> message:'}</label>
                        <textarea
                          value={formData.message}
                          onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                          placeholder="Your message..."
                          rows={4}
                          style={{ ...inputStyle, resize: 'vertical' as const }}
                          onFocus={(e) => { e.target.style.borderColor = 'rgba(139,92,246,0.5)'; e.target.style.boxShadow = '0 0 12px rgba(139,92,246,0.15)'; }}
                          onBlur={(e) => { e.target.style.borderColor = 'rgba(139,92,246,0.12)'; e.target.style.boxShadow = 'none'; }}
                        />
                      </div>

                      {status === 'error' && errorMsg && (
                        <p className="text-xs" style={{ color: 'var(--j-rose)' }}>{errorMsg}</p>
                      )}

                      <motion.button
                        type="submit"
                        disabled={status === 'sending'}
                        className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer border-none flex items-center justify-center gap-2"
                        style={{
                          background: 'linear-gradient(135deg, var(--j-violet), var(--j-cyan))',
                          color: 'white',
                          opacity: status === 'sending' ? 0.7 : 1,
                        }}
                        whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(139,92,246,0.3)' }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {status === 'sending' ? (
                          <><Loader2 size={16} style={{ animation: 'spin-slow 1s linear infinite' }} /> Transmitting...</>
                        ) : (
                          <><Send size={16} /> Send Transmission ▸</>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
