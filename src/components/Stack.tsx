import { motion } from 'motion/react';
import { skills } from '../data';
import { Skill } from '../types';

const CATEGORY_LABELS: Record<Skill['category'], string> = {
  languages: 'Languages',
  frontend: 'Frontend',
  backend: 'Backend',
  data: 'Data',
  tools: 'Tools',
};

const ORDER: Skill['category'][] = ['frontend', 'backend', 'data', 'languages', 'tools'];

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="container-edit">
        <motion.div
          className="eyebrow mb-4"
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="idx">03</span> — Technical Stack
        </motion.div>

        <motion.h2
          className="display-heading text-3xl sm:text-4xl mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          Tools of the trade.
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-10">
          {ORDER.map((cat, colIdx) => (
            <motion.div
              key={cat}
              className="stack-col"
              initial={{ opacity: 0, x: colIdx % 2 === 0 ? -18 : 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: colIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="eyebrow mb-1" style={{ color: 'var(--text-dim)' }}>{CATEGORY_LABELS[cat]}</div>
              <div>
                {skills.filter((s) => s.category === cat).map((s, i) => (
                  <motion.div
                    key={s.name}
                    className="stack-item"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.3, delay: colIdx * 0.08 + i * 0.05 }}
                  >
                    {s.name}
                    <span className="tag-detail">{s.detail}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
