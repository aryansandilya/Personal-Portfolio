import { motion } from 'motion/react';
import { Terminal, Heart, ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data';

const navLinks = [
  { label: 'About', href: 'about' },
  { label: 'Projects', href: 'projects' },
  { label: 'Stats', href: 'stats' },
  { label: 'Experience', href: 'experience' },
  { label: 'Contact', href: 'contact' },
];

const socialLinks = [
  { icon: Github, label: 'GitHub', href: `https://github.com/${personalInfo.github}` },
  { icon: Linkedin, label: 'LinkedIn', href: personalInfo.linkedin },
  { icon: Mail, label: 'Email', href: `mailto:${personalInfo.email}` },
];

export default function Footer() {
  const scrollToTop = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative" style={{ background: 'var(--j-bg-alt)', borderTop: '1px solid rgba(139,92,246,0.08)' }}>
      {/* Gradient divider line */}
      <div className="h-[1px] w-full" style={{ background: 'linear-gradient(to right, transparent, var(--j-violet), var(--j-cyan), transparent)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, var(--j-violet), var(--j-cyan))' }}>
                <Terminal size={14} className="text-white" />
              </div>
              <span className="font-display font-bold gradient-text">Aryan Sandilya</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--j-text-dim)' }}>
              Full-Stack Developer crafting high-performance web applications.
              Building the future, one commit at a time.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: 'var(--j-text-muted)' }}>
              Navigation
            </h4>
            <div className="space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => document.getElementById(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-sm font-mono cursor-pointer bg-transparent border-none transition-colors"
                  style={{ color: 'var(--j-text-dim)', padding: 0 }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--j-violet-light)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--j-text-dim)'}
                >
                  {'>'} {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: 'var(--j-text-muted)' }}>
              Connect
            </h4>
            <div className="space-y-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-mono no-underline transition-colors"
                  style={{ color: 'var(--j-text-dim)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--j-violet-light)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--j-text-dim)'}
                >
                  <link.icon size={14} />
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(139,92,246,0.06)' }}>
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-mono" style={{ color: 'var(--j-text-dim)' }}>
              © {new Date().getFullYear()} Aryan Sandilya. All rights reserved.
            </p>
            <p className="text-[11px] font-mono flex items-center gap-1 justify-center sm:justify-start mt-1" style={{ color: 'var(--j-text-dim)' }}>
              Built with <span className="text-red-400">☕</span> and cosmic energy
              <Heart size={10} className="text-red-400" style={{ animation: 'pulse-glow 2s ease infinite' }} />
            </p>
          </div>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer border-none"
            style={{ background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.2)', color: 'var(--j-violet-light)' }}
            whileHover={{ scale: 1.15, boxShadow: '0 0 15px rgba(139,92,246,0.3)' }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
