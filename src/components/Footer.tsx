import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data';

const navLinks = [
  { label: 'Work', href: 'projects' },
  { label: 'Stack', href: 'stack' },
  { label: 'Experience', href: 'experience' },
  { label: 'About', href: 'about' },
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
    <footer className="relative" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="container-edit py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <span className="font-display font-bold text-sm" style={{ color: 'var(--text)' }}>ARYAN SANDILYA</span>
            <p className="text-xs leading-relaxed mt-3" style={{ color: 'var(--text-dim)' }}>
              Software developer building full-stack applications, backend systems and intelligent developer tools.
            </p>
          </div>

          <div>
            <h4 className="eyebrow mb-4" style={{ color: 'var(--text-dim)' }}>Navigation</h4>
            <div className="space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => document.getElementById(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-sm font-mono cursor-pointer bg-transparent border-none transition-colors p-0"
                  style={{ color: 'var(--text-dim)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-bright)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="eyebrow mb-4" style={{ color: 'var(--text-dim)' }}>Connect</h4>
            <div className="space-y-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-mono no-underline transition-colors"
                  style={{ color: 'var(--text-dim)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-bright)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
                >
                  <link.icon size={13} />
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid var(--border)' }}>
          <p className="text-[11px] font-mono" style={{ color: 'var(--text-dim)' }}>
            © {new Date().getFullYear()} Aryan Sandilya. Built with React, Vite &amp; Tailwind.
          </p>

          <button
            onClick={scrollToTop}
            className="w-8 h-8 flex items-center justify-center cursor-pointer border-none"
            style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-dim)', borderRadius: 'var(--radius-sm)' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent-bright)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-dim)'; }}
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
