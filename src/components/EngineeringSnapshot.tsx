import { motion } from 'motion/react';
import { engineeringSnapshot } from '../data';

export default function EngineeringSnapshot() {
  return (
    <section id="snapshot" className="section">
      <div className="container-edit">
        <motion.div
          className="eyebrow mb-4"
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="idx">01</span> — Engineering Snapshot
        </motion.div>

        <motion.h2
          className="display-heading text-3xl sm:text-4xl mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          What I build with.
        </motion.h2>

        <div>
          {engineeringSnapshot.map((row, i) => (
            <motion.div
              key={row.label}
              className="spec-row relative"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <motion.span
                className="absolute top-0 left-0 h-px w-full"
                style={{ background: 'var(--accent)', transformOrigin: 'left' }}
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: i * 0.08 + 0.1, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="spec-label">{row.label}</div>
              <div>
                <div className="spec-value">{row.value}</div>
                <div className="spec-detail mt-1">{row.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
