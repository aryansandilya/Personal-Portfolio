import { motion } from 'motion/react';
import { Briefcase, Calendar, CheckCircle2, Globe, Database, Network, FileCode } from 'lucide-react';
import { experiences } from '../data';

const highlights = [
  { icon: Globe, title: 'GIS Interfaces', desc: 'Designed geographic information system interfaces for railway networks' },
  { icon: Database, title: 'REST APIs', desc: 'Built and integrated RESTful APIs with structured JSON data processing' },
  { icon: Network, title: 'Enterprise Systems', desc: 'Worked within large-scale government enterprise architectures' },
  { icon: FileCode, title: 'System Integration', desc: 'Strengthened API design and real-world system integration skills' },
];

export default function Experience() {
  return (
    <div className="journey-section relative grid-pattern">
      <div className="nebula nebula-violet" style={{ width: '400px', height: '400px', top: '10%', left: '-150px', opacity: 0.15 }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div className="chapter-marker" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          Chapter 05 — The Voyage Log
        </motion.div>
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
          <span className="gradient-text">Professional Experience</span>
        </motion.h2>

        {/* Timeline */}
        <div className="mt-12 relative">
          {/* Vertical timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-[2px]"
            style={{ background: 'linear-gradient(to bottom, var(--j-violet), var(--j-cyan), transparent)' }} />

          {experiences.map((exp, expIdx) => (
            <motion.div
              key={exp.id}
              className="relative pl-16 md:pl-20 pb-12"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: expIdx * 0.2 }}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-6 top-2 z-10">
                <div className="w-4 h-4 rounded-full"
                  style={{ background: 'var(--j-violet)', border: '3px solid var(--j-bg)', boxShadow: '0 0 12px rgba(139,92,246,0.5)' }} />
                <div className="absolute inset-[-4px] rounded-full" style={{ border: '1px solid rgba(139,92,246,0.2)', animation: 'pulse-ring 2.5s ease-out infinite' }} />
              </div>

              {/* Experience card */}
              <div className="glass-card p-6 md:p-8">
                {/* Header */}
                <div className="flex flex-wrap items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(139,92,246,0.15)' }}>
                    <Briefcase size={22} style={{ color: 'var(--j-violet-light)' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-display font-bold gradient-text mb-1">{exp.role}</h3>
                    <p className="text-sm" style={{ color: 'var(--j-text-muted)' }}>{exp.company}</p>
                  </div>
                </div>

                {/* Period badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono mb-5"
                  style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.15)', color: 'var(--j-cyan)' }}>
                  <Calendar size={12} />
                  {exp.period}
                </div>

                {/* Description */}
                <div className="space-y-3 mb-5">
                  {exp.description.map((point, i) => (
                    <motion.div
                      key={i}
                      className="flex gap-3"
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--j-emerald)' }} />
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--j-text-muted)' }}>{point}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech, i) => (
                    <motion.span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono"
                      style={{ background: 'rgba(139,92,246,0.1)', color: 'var(--j-violet-light)', border: '1px solid rgba(139,92,246,0.1)' }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Key Highlights Grid */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          <h3 className="text-sm font-mono mb-6 mt-4" style={{ color: 'var(--j-text-muted)' }}>// Key Highlights</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                className="glass-card p-5 text-center"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center"
                  style={{ background: 'rgba(139,92,246,0.12)' }}>
                  <h.icon size={20} style={{ color: 'var(--j-violet-light)' }} />
                </div>
                <h4 className="text-sm font-semibold mb-1" style={{ color: 'var(--j-text)' }}>{h.title}</h4>
                <p className="text-xs" style={{ color: 'var(--j-text-dim)' }}>{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
