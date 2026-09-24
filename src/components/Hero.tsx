import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Github, ArrowDown } from 'lucide-react';
import { personalInfo } from '../data';

const TERMINAL_LINES: { prompt?: string; text: string; color?: string }[] = [
  { prompt: '$', text: 'whoami' },
  { text: 'aryan-sandilya', color: 'var(--text-muted)' },
  { prompt: '$', text: 'stack --top' },
  { text: 'Next.js · React · Node.js', color: 'var(--text-muted)' },
  { text: 'Python · FastAPI · Java · PostgreSQL', color: 'var(--text-muted)' },
  { prompt: '$', text: 'status' },
  { text: 'building...', color: 'var(--accent-bright)' },
];

function TerminalPanel() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [done, setDone] = useState(false);
  const reduceMotion = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (reduceMotion.current) {
      setLineIndex(TERMINAL_LINES.length);
      setDone(true);
      return;
    }

    if (lineIndex >= TERMINAL_LINES.length) {
      setDone(true);
      return;
    }

    const current = TERMINAL_LINES[lineIndex];
    if (charIndex < current.text.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 22);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, 220);
    return () => clearTimeout(t);
  }, [lineIndex, charIndex]);

  return (
    <div className="terminal w-full">
      <div className="terminal-bar">
        <span className="terminal-dot" />
        <span className="terminal-dot" />
        <span className="terminal-dot" />
        <span className="ml-1 font-mono text-[10px]" style={{ color: 'var(--text-dim)' }}>
          ~/aryan-sandilya
        </span>
      </div>
      <div className="terminal-body">
        {TERMINAL_LINES.slice(0, lineIndex).map((line, i) => (
          <div key={i}>
            {line.prompt && <span className="terminal-prompt">{line.prompt} </span>}
            <span style={{ color: line.color || 'var(--text)' }}>{line.text}</span>
          </div>
        ))}
        {!done && lineIndex < TERMINAL_LINES.length && (
          <div>
            {TERMINAL_LINES[lineIndex].prompt && (
              <span className="terminal-prompt">{TERMINAL_LINES[lineIndex].prompt} </span>
            )}
            <span style={{ color: TERMINAL_LINES[lineIndex].color || 'var(--text)' }}>
              {TERMINAL_LINES[lineIndex].text.slice(0, charIndex)}
            </span>
            <span className="caret" />
          </div>
        )}
        {done && <span className="caret" />}
      </div>
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [coord, setCoord] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      setCoord({ x: Math.round(e.clientX - rect.left), y: Math.round(e.clientY - rect.top) });
    };
    const handleLeave = () => setCoord(null);
    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div
      ref={heroRef}
      className="section min-h-screen relative flex items-center"
      style={{ paddingTop: '6rem' }}
    >
      {coord && (
        <span
          className="coord-readout tabular hidden md:block"
          style={{ position: 'absolute', left: coord.x + 16, top: coord.y + 8, zIndex: 5 }}
        >
          X: {coord.x} Y: {coord.y}
        </span>
      )}

      <div className="container-edit w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left column */}
          <div className="lg:col-span-7">
            <motion.div
              className="eyebrow mb-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              SOFTWARE DEVELOPER
            </motion.div>

            <motion.h1
              className="display-heading text-6xl sm:text-7xl lg:text-[5.5rem]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {personalInfo.name.split(' ')[0]}
              <br />
              {personalInfo.name.split(' ').slice(1).join(' ')}
            </motion.h1>

            <motion.p
              className="display-heading mt-5 text-xl sm:text-2xl lg:text-[1.75rem]"
              style={{ color: 'var(--text-muted)', fontWeight: 600 }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Building software that solves real problems.
            </motion.p>

            <motion.p
              className="body-copy mt-5 text-base sm:text-lg"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 mt-9"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="btn btn-primary"
              >
                View Projects
                <ArrowRight size={15} />
              </a>
              <a
                href={`https://github.com/${personalInfo.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <Github size={15} />
                GitHub
              </a>
            </motion.div>
          </div>

          {/* Right column — photo + terminal */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-center lg:items-end gap-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="photo-frame" style={{ width: '200px', maxWidth: '55vw' }}>
              <img src={personalInfo.avatarUrl} alt={personalInfo.name} />
            </div>
            <div className="float-slow" style={{ width: '340px', maxWidth: '90vw' }}>
              <TerminalPanel />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="eyebrow" style={{ letterSpacing: '0.15em' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={15} style={{ color: 'var(--text-dim)' }} />
        </motion.div>
      </motion.div>
    </div>
  );
}
