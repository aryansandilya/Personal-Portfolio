import { ReactElement } from 'react';
import { motion, Variants } from 'motion/react';
import { Github, ArrowUpRight } from 'lucide-react';
import { projects } from '../data';
import { Project } from '../types';
import { UheiVisual, CodeReviewVisual, EventHubVisual, EmergencyLinkVisual } from './ProjectVisuals';

const VISUALS: Record<NonNullable<Project['visual']>, () => ReactElement> = {
  uhei: UheiVisual,
  codereview: CodeReviewVisual,
  eventhub: EventHubVisual,
  emergencylink: EmergencyLinkVisual,
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

const imageReveal: Variants = {
  hidden: { clipPath: 'inset(0 0 100% 0)', opacity: 0.4 },
  visible: { clipPath: 'inset(0 0 0% 0)', opacity: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

function FeaturedProject({ project }: { project: Project }) {
  const Visual = project.visual && VISUALS[project.visual];
  return (
    <motion.div
      className="case-study"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
    >
      <motion.div variants={imageReveal} className="project-visual-frame mb-8" style={{ aspectRatio: '16/8' }}>
        {project.screenshot ? (
          <img src={project.screenshot} alt={`${project.title} screenshot`} />
        ) : (
          Visual && <Visual />
        )}
      </motion.div>

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="lg:max-w-2xl">
          <motion.div variants={fadeUp} className="flex items-baseline gap-3 mb-3">
            <span className="project-index">{project.number}</span>
            <span className="section-num" style={{ textTransform: 'uppercase' }}>{project.status}</span>
          </motion.div>
          <motion.h3 variants={fadeUp} className="display-heading text-2xl sm:text-3xl mb-3">{project.title}</motion.h3>
          <motion.p variants={fadeUp} className="body-copy text-sm sm:text-base">{project.description}</motion.p>

          <motion.ul variants={stagger} className="mt-5 space-y-1.5">
            {project.highlights.slice(0, 4).map((h) => (
              <motion.li variants={fadeUp} key={h} className="text-sm flex gap-2" style={{ color: 'var(--text-muted)' }}>
                <span style={{ color: 'var(--accent)' }}>—</span>
                {h}
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <motion.div variants={fadeUp} className="lg:w-64 flex-shrink-0">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t) => (
              <span key={t} className="tech-tag">{t}</span>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-link arrow-link">
                <Github size={14} />
                Source
                <ArrowUpRight size={13} />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link arrow-link">
                Live Demo
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function MinorProject({ project, reverse }: { project: Project; reverse: boolean; key?: string }) {
  const Visual = project.visual && VISUALS[project.visual];
  return (
    <motion.div
      className="case-study"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
          <motion.div variants={fadeUp} className="flex items-baseline gap-3 mb-3">
            <span className="project-index">{project.number}</span>
            <span className="section-num" style={{ textTransform: 'uppercase' }}>{project.status}</span>
          </motion.div>
          <motion.h3 variants={fadeUp} className="display-heading text-xl sm:text-2xl mb-3">{project.title}</motion.h3>
          <motion.p variants={fadeUp} className="body-copy text-sm">{project.description}</motion.p>

          <motion.ul variants={stagger} className="mt-4 space-y-1.5">
            {project.highlights.slice(0, 3).map((h) => (
              <motion.li variants={fadeUp} key={h} className="text-sm flex gap-2" style={{ color: 'var(--text-muted)' }}>
                <span style={{ color: 'var(--accent)' }}>—</span>
                {h}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mt-5 mb-5">
            {project.tech.map((t) => (
              <span key={t} className="tech-tag">{t}</span>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center gap-5">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-link arrow-link">
                <Github size={13} />
                Source
                <ArrowUpRight size={12} />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link arrow-link">
                Live
                <ArrowUpRight size={12} />
              </a>
            )}
          </motion.div>
        </div>

        <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
          <motion.div variants={imageReveal} className="project-visual-frame" style={{ aspectRatio: '16/10' }}>
            {project.screenshot ? (
              <img src={project.screenshot} alt={`${project.title} screenshot`} />
            ) : (
              Visual && <Visual />
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="section">
      <div className="container-edit">
        <motion.div
          className="eyebrow mb-4"
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="idx">02</span> — Selected Work
        </motion.div>

        <motion.h2
          className="display-heading text-3xl sm:text-4xl mb-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          Projects I've built.
        </motion.h2>
        <p className="body-copy mb-12 text-sm sm:text-base">
          Five systems spanning ML-driven prediction, developer tooling, and full-stack applications.
          The source for each one is a click away.
        </p>

        <FeaturedProject project={featured} />
        {rest.map((p, i) => (
          <MinorProject key={p.id} project={p} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
