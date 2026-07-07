import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Mail, ArrowDown, MapPin, Sparkles } from 'lucide-react';
import { personalInfo } from '../data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } },
};

export default function Hero() {
  const firstName = personalInfo.name.split(' ')[0];
  const lastName = personalInfo.name.split(' ').slice(1).join(' ');

  return (
    <div className="journey-section min-h-screen grid-pattern relative flex items-center" style={{ paddingTop: '6rem' }}>
      {/* Nebula decorations */}
      <div className="nebula nebula-violet" style={{ width: '500px', height: '500px', top: '-150px', left: '-150px', opacity: 0.2 }} />
      <div className="nebula nebula-cyan" style={{ width: '450px', height: '450px', bottom: '-100px', right: '-100px', opacity: 0.15 }} />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column — Text */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Chapter marker */}
            <motion.div className="chapter-marker" variants={itemVariants}>
              Chapter 01 — The Launch Pad
            </motion.div>

            {/* Available badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: '#6ee7b7' }}>
                <span className="w-2 h-2 rounded-full bg-emerald-400" style={{ animation: 'pulse-glow 2s ease infinite' }} />
                Available for Hire
              </span>
            </motion.div>

            {/* Role */}
            <motion.p variants={itemVariants} className="text-lg font-medium" style={{ color: 'var(--j-text-muted)' }}>
              {personalInfo.role}
            </motion.p>

            {/* Name — BIG */}
            <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display font-bold leading-[0.95] tracking-tight">
              <span className="block" style={{ background: 'linear-gradient(135deg, #ffffff, #e2e8f0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {firstName}
              </span>
              <span className="block gradient-text text-glow">
                {lastName}
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p variants={itemVariants} className="text-base sm:text-lg max-w-lg leading-relaxed" style={{ color: 'var(--j-text-muted)' }}>
              {personalInfo.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <motion.a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white no-underline"
                style={{ background: 'linear-gradient(135deg, var(--j-violet), var(--j-cyan))' }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(139, 92, 246, 0.4)' }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
                <ArrowRight size={16} />
              </motion.a>
              <motion.a
                href={`https://github.com/${personalInfo.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold no-underline"
                style={{ border: '1px solid rgba(139, 92, 246, 0.3)', color: 'var(--j-text)', background: 'transparent' }}
                whileHover={{ scale: 1.05, borderColor: 'rgba(139, 92, 246, 0.6)', boxShadow: '0 0 15px rgba(139, 92, 246, 0.2)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={16} />
                GitHub Profile
              </motion.a>
            </motion.div>

            {/* Social strip */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-5 pt-2" style={{ color: 'var(--j-text-dim)' }}>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono no-underline transition-colors hover:text-violet-400"
                style={{ color: 'inherit' }}>
                <Linkedin size={13} /> LinkedIn
              </a>
              <a href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono no-underline transition-colors hover:text-violet-400"
                style={{ color: 'inherit' }}>
                <Mail size={13} /> {personalInfo.email}
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono">
                <MapPin size={13} /> {personalInfo.location}
              </span>
            </motion.div>
          </motion.div>

          {/* Right column — Terminal Portrait */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.5 }}
          >
            <div className="relative" style={{ animation: 'float-subtle 6s ease-in-out infinite' }}>
              {/* Glow behind terminal */}
              <div className="absolute inset-0 rounded-3xl" style={{
                background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent 70%)',
                filter: 'blur(40px)',
                transform: 'scale(1.3)',
              }} />

              {/* Terminal window */}
              <div className="relative rounded-3xl overflow-hidden box-glow"
                style={{ background: 'rgba(15, 15, 35, 0.8)', border: '1px solid rgba(139, 92, 246, 0.15)', width: '340px', maxWidth: '90vw' }}>
                
                {/* macOS title bar */}
                <div className="flex items-center gap-2 px-4 py-3" style={{ background: 'rgba(10, 10, 25, 0.8)', borderBottom: '1px solid rgba(139, 92, 246, 0.08)' }}>
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 text-[10px] font-mono" style={{ color: 'var(--j-text-dim)' }}>developer_profile.tsx</span>
                </div>

                {/* Code lines above image */}
                <div className="px-4 py-2 font-mono text-[10px] leading-relaxed" style={{ color: 'var(--j-text-dim)' }}>
                  <div><span style={{ color: 'var(--j-violet-light)' }}>import</span> {'{ Developer }'} <span style={{ color: 'var(--j-violet-light)' }}>from</span> <span style={{ color: 'var(--j-cyan)' }}>'@universe'</span>;</div>
                  <div><span style={{ color: 'var(--j-violet-light)' }}>import</span> skills <span style={{ color: 'var(--j-violet-light)' }}>from</span> <span style={{ color: 'var(--j-cyan)' }}>'./arsenal'</span>;</div>
                </div>

                {/* Portrait */}
                <div className="relative mx-4 rounded-xl overflow-hidden" style={{ aspectRatio: '1', background: 'var(--j-bg)' }}>
                  <img
                    src={personalInfo.avatarUrl}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  {/* Scan line */}
                  <div className="absolute left-0 right-0 h-[2px] pointer-events-none"
                    style={{
                      background: 'linear-gradient(to right, transparent, rgba(139,92,246,0.3), transparent)',
                      animation: 'scan 3s linear infinite',
                    }}
                  />
                </div>

                {/* Status bar */}
                <div className="flex items-center justify-between px-4 py-2 font-mono text-[10px]" style={{ color: 'var(--j-text-dim)' }}>
                  <span className="flex items-center gap-1.5">
                    <Sparkles size={10} className="text-violet-400" style={{ animation: 'spin-slow 4s linear infinite' }} />
                    status: online
                  </span>
                  <span>v2.0.26</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-xs font-mono" style={{ color: 'var(--j-text-dim)' }}>Scroll to begin your journey</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={18} style={{ color: 'var(--j-violet-light)' }} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
