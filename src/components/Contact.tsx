import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Linkedin, Github, Send, CheckCircle, Loader2, ArrowUpRight } from 'lucide-react';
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

  const contactLinks = [
    { icon: Mail, label: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Linkedin, label: 'LinkedIn', href: personalInfo.linkedin },
    { icon: Github, label: `github.com/${personalInfo.github}`, href: `https://github.com/${personalInfo.github}` },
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
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setStatus('success');
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setStatus('idle');
    setErrorMsg('');
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.7rem 0.85rem',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border)',
    background: 'var(--bg)',
    color: 'var(--text)',
    fontSize: '0.85rem',
    fontFamily: 'var(--font-mono)',
    outline: 'none',
    transition: 'border-color 0.2s ease',
  };

  return (
    <section id="contact" className="section">
      <div className="container-edit">
        <motion.div
          className="eyebrow mb-4"
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="idx">06</span> — Contact
        </motion.div>

        <motion.h2
          className="display-heading text-4xl sm:text-5xl mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          Let's build something useful.
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left — direct links */}
          <div className="lg:col-span-5">
            <p className="body-copy text-sm sm:text-base mb-8">
              Open to software engineering internships and full-stack / backend roles.
              The fastest way to reach me is email — I read everything that lands there.
            </p>
            <div>
              {contactLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3.5 no-underline group"
                  style={{ borderTop: '1px solid var(--border)' }}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <span className="flex items-center gap-3 text-sm font-mono" style={{ color: 'var(--text-muted)' }}>
                    <link.icon size={15} style={{ color: 'var(--text-dim)' }} />
                    {link.label}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    style={{ color: 'var(--text-dim)' }}
                  />
                </motion.a>
              ))}
              <div style={{ borderTop: '1px solid var(--border)' }} />
            </div>

            <div className="flex items-center gap-2.5 mt-10">
              <span className="status-dot" />
              <span className="eyebrow" style={{ color: 'var(--text-dim)' }}>{personalInfo.availability.toUpperCase()}</span>
            </div>
          </div>

          {/* Right — form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <div className="terminal">
              <div className="terminal-bar">
                <span className="terminal-dot" />
                <span className="terminal-dot" />
                <span className="terminal-dot" />
                <span className="ml-1 font-mono text-[10px]" style={{ color: 'var(--text-dim)' }}>new_message.sh</span>
              </div>

              <div className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="success"
                      className="text-center py-10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <CheckCircle size={30} style={{ color: 'var(--ok)' }} className="mx-auto mb-4" />
                      <h3 className="font-display font-semibold text-lg mb-1" style={{ color: 'var(--text)' }}>Message sent.</h3>
                      <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>I'll get back to you as soon as I can.</p>
                      <button onClick={resetForm} className="btn btn-outline">Send another</button>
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
                        { key: 'name', label: 'name', placeholder: 'Your name' },
                        { key: 'email', label: 'email', placeholder: 'your@email.com' },
                        { key: 'subject', label: 'subject', placeholder: "What's this about?" },
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-xs font-mono mb-1.5" style={{ color: 'var(--text-dim)' }}>
                            {'> '}{field.label}:
                          </label>
                          <input
                            type={field.key === 'email' ? 'email' : 'text'}
                            value={formData[field.key as keyof FormData]}
                            onChange={(e) => setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))}
                            placeholder={field.placeholder}
                            style={inputStyle}
                            onFocus={(e) => { e.target.style.borderColor = 'var(--accent)'; }}
                            onBlur={(e) => { e.target.style.borderColor = 'var(--border)'; }}
                          />
                        </div>
                      ))}
                      <div>
                        <label className="block text-xs font-mono mb-1.5" style={{ color: 'var(--text-dim)' }}>{'> message:'}</label>
                        <textarea
                          value={formData.message}
                          onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                          placeholder="Your message..."
                          rows={4}
                          style={{ ...inputStyle, resize: 'vertical' }}
                          onFocus={(e) => { e.target.style.borderColor = 'var(--accent)'; }}
                          onBlur={(e) => { e.target.style.borderColor = 'var(--border)'; }}
                        />
                      </div>

                      {status === 'error' && errorMsg && (
                        <p className="text-xs" style={{ color: '#c97b6c' }}>{errorMsg}</p>
                      )}

                      <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full justify-center">
                        {status === 'sending' ? (
                          <><Loader2 size={15} className="animate-spin" /> Sending...</>
                        ) : (
                          <><Send size={15} /> Send message</>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
