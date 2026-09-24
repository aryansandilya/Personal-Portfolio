import { motion, Variants } from 'motion/react';
import { MapPin, Mail } from 'lucide-react';
import { personalInfo } from '../data';

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const INTERESTS = [
  'Web development',
  'Backend engineering',
  'APIs & system design',
  'Databases',
  'ML / AI systems',
  'Open-source development',
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-edit">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <motion.div
            className="lg:col-span-4"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <motion.div variants={fadeUp} className="eyebrow mb-4">
              <span className="idx">05</span> — About
            </motion.div>
            <motion.h2 variants={fadeUp} className="display-heading text-3xl sm:text-4xl">
              Who's building this.
            </motion.h2>

            <motion.div variants={fadeUp} className="mt-6 space-y-3">
              <div className="flex items-center gap-2.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                <MapPin size={14} style={{ color: 'var(--text-dim)' }} />
                {personalInfo.location}
              </div>
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                <Mail size={14} style={{ color: 'var(--text-dim)' }} />
                {personalInfo.email}
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <p className="body-copy text-base sm:text-lg max-w-none" style={{ color: 'var(--text)' }}>
              {personalInfo.shortBio}
            </p>

            <div className="hline my-8" />

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3">
              {INTERESTS.map((interest) => (
                <div key={interest} className="text-sm flex gap-2" style={{ color: 'var(--text-muted)' }}>
                  <span style={{ color: 'var(--accent)' }}>—</span>
                  {interest}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
