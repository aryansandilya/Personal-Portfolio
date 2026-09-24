import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { personalInfo } from '../data';

const NAV_ITEMS = [
  { label: 'Work', href: 'projects' },
  { label: 'Stack', href: 'stack' },
  { label: 'Experience', href: 'experience' },
  { label: 'About', href: 'about' },
  { label: 'Contact', href: 'contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', ...NAV_ITEMS.map((item) => item.href)];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-[100]"
      style={{
        background: scrolled ? 'rgba(11, 11, 10, 0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'background-color 0.3s ease, border-color 0.3s ease',
        isolation: 'isolate',
      }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="container-edit">
        <div className={`flex items-center justify-between transition-[height] duration-300 ${scrolled ? 'h-14' : 'h-20'}`}>
          {/* Logo */}
          <button
            className="flex items-center gap-2 bg-transparent border-none cursor-pointer group"
            onClick={() => scrollTo('hero')}
          >
            <span className="font-display font-bold text-sm tracking-tight" style={{ color: 'var(--text)' }}>
              ARYAN SANDILYA
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className={`nav-link ${activeSection === item.href ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Status + Mobile Toggle */}
          <div className="flex items-center gap-5">
            <div className="hidden md:flex items-center gap-2 eyebrow" style={{ color: 'var(--text-dim)' }}>
              <span className="status-dot" />
              <span>{personalInfo.availability.toUpperCase()}</span>
            </div>

            <button
              className="lg:hidden p-1.5 rounded bg-transparent border-none cursor-pointer"
              style={{ color: 'var(--text)' }}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden"
            style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}
          >
            <div className="container-edit py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollTo(item.href)}
                  className="block w-full text-left px-2 py-3 text-sm font-medium bg-transparent border-none cursor-pointer"
                  style={{
                    color: activeSection === item.href ? 'var(--text)' : 'var(--text-muted)',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  {item.label}
                </button>
              ))}
              <div className="flex items-center gap-2 eyebrow pt-4" style={{ color: 'var(--text-dim)' }}>
                <span className="status-dot" />
                <span>{personalInfo.availability.toUpperCase()}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
