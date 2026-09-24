import { motion } from 'motion/react';
import { Briefcase, Calendar } from 'lucide-react';
import { experiences, commitLog } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-edit">
        <motion.div
          className="eyebrow mb-4"
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="idx">04</span> — Experience
        </motion.div>

        <motion.h2
          className="display-heading text-3xl sm:text-4xl mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          A log of what shipped.
        </motion.h2>

        {/* Formal role */}
        {experiences.map((exp) => (
          <div key={exp.id} className="card-flat p-6 sm:p-7 mb-12">
            <div className="flex flex-wrap items-start gap-4 mb-4">
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ background: 'var(--accent-dim)', borderRadius: 'var(--radius-sm)' }}>
                <Briefcase size={17} style={{ color: 'var(--accent-bright)' }} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-semibold text-lg" style={{ color: 'var(--text)' }}>{exp.role}</h3>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{exp.company}</p>
              </div>
              <div className="eyebrow" style={{ color: 'var(--text-dim)' }}>
                <Calendar size={11} />
                {exp.period}
              </div>
            </div>

            <ul className="space-y-2 mb-5">
              {exp.description.map((point, i) => (
                <li key={i} className="text-sm flex gap-2" style={{ color: 'var(--text-muted)' }}>
                  <span style={{ color: 'var(--accent)' }}>—</span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {exp.tech.map((t) => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>
          </div>
        ))}

        {/* Git-log style build history */}
        <div className="eyebrow mb-4" style={{ color: 'var(--text-dim)' }}>git log --oneline --graph</div>
        <div>
          {commitLog.map((c, i) => (
            <motion.div
              key={c.label}
              className="commit-row"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <div className="commit-hash tabular">{c.date}</div>
              <div className="commit-rail"><span className="commit-node" /></div>
              <div className="pb-7">
                <div className="text-sm font-medium" style={{ color: 'var(--text)' }}>
                  {c.label}
                  <span className="tech-tag ml-2" style={{ fontSize: '0.62rem' }}>{c.branch}</span>
                </div>
                <div className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>{c.note}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
