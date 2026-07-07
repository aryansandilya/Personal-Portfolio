import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, Github, ExternalLink, X, Sparkles } from 'lucide-react';
import { projects } from '../data';
import { Project } from '../types';

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  key?: string;
  onSelect: (p: Project) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass-card animated-border overflow-hidden flex flex-col"
    >
      {/* Gradient banner */}
      <div
        className={`relative h-48 bg-gradient-to-r ${project.image} flex items-center justify-center overflow-hidden`}
      >
        {/* Subtle grid overlay on banner */}
        <div className="absolute inset-0 opacity-10 grid-pattern" />

        {/* Center icon */}
        <motion.div
          className="relative z-10"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Code2 className="w-16 h-16 text-white/60" strokeWidth={1.5} />
        </motion.div>

        {/* Floating decorative dots */}
        <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-white/30" style={{ animation: 'twinkle 3s ease infinite' }} />
        <div className="absolute bottom-6 left-6 w-1.5 h-1.5 rounded-full bg-white/20" style={{ animation: 'twinkle 4s ease infinite 1s' }} />

        {/* Category badge */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 text-[0.65rem] font-mono uppercase tracking-wider text-white/80">
          Full-Stack
        </div>
      </div>

      {/* Card body */}
      <div className="p-6 flex flex-col flex-1">
        {/* Title */}
        <h3 className="text-xl font-display font-bold text-[var(--j-text)] mb-3 group-hover:text-white transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-[var(--j-text-muted)] text-sm leading-relaxed mb-5 line-clamp-3">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 text-[0.65rem] font-mono rounded-md bg-[var(--j-violet)]/10 text-[var(--j-violet-light)] border border-[var(--j-violet)]/15 tracking-wide"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Spacer to push actions to bottom */}
        <div className="mt-auto" />

        {/* Action row */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--j-glass-border)]">
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-[var(--j-text-muted)] hover:text-[var(--j-violet-light)] transition-colors duration-300"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-[var(--j-text-muted)] hover:text-[var(--j-cyan)] transition-colors duration-300"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={() => onSelect(project)}
            className="px-4 py-1.5 text-xs font-medium rounded-full bg-[var(--j-violet)]/15 text-[var(--j-violet-light)] border border-[var(--j-violet)]/20 hover:bg-[var(--j-violet)]/25 hover:border-[var(--j-violet)]/40 transition-all duration-300 cursor-pointer"
          >
            Read More
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal content */}
      <motion.div
        className="glass-card-strong relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-none"
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      >
        {/* Gradient header */}
        <div
          className={`relative h-56 bg-gradient-to-r ${project.image} flex items-center justify-center rounded-t-3xl overflow-hidden`}
        >
          <div className="absolute inset-0 opacity-10 grid-pattern" />
          <Code2 className="w-20 h-20 text-white/50" strokeWidth={1.2} />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/60 transition-all duration-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Category badge */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 text-[0.65rem] font-mono uppercase tracking-wider text-white/80">
            Full-Stack
          </div>
        </div>

        {/* Body */}
        <div className="p-8">
          <h3 className="text-2xl font-display font-bold text-[var(--j-text)] mb-4">
            {project.title}
          </h3>

          <p className="text-[var(--j-text-muted)] leading-relaxed text-sm mb-6">
            {project.longDescription || project.description}
          </p>

          {/* Tech tags */}
          <div className="mb-6">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--j-text-dim)] mb-3">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 text-[0.7rem] font-mono rounded-lg bg-[var(--j-violet)]/10 text-[var(--j-violet-light)] border border-[var(--j-violet)]/15 tracking-wide"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--j-glass-border-hover)] to-transparent mb-6" />

          {/* Action links */}
          <div className="flex items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-white/5 text-[var(--j-text)] border border-[var(--j-glass-border)] hover:border-[var(--j-glass-border-hover)] hover:bg-white/10 transition-all duration-300"
              >
                <Github className="w-4 h-4" />
                View Source
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-[var(--j-violet)] to-[var(--j-cyan)] text-white hover:shadow-lg hover:shadow-[var(--j-violet)]/20 transition-all duration-300"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="journey-section">
      {/* Decorative nebula blob */}
      <div
        className="nebula nebula-cyan"
        style={{ width: '500px', height: '500px', top: '-80px', right: '-150px' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Chapter marker */}
        <motion.div
          className="chapter-marker"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Chapter 03 — The Creations
        </motion.div>

        {/* Section title */}
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="gradient-text">Featured Projects</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="text-[var(--j-text-muted)] max-w-2xl text-base leading-relaxed mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Sparkles className="w-4 h-4 inline-block mr-2 text-[var(--j-amber)] -mt-0.5" />
          A curated collection of projects that showcase my passion for building impactful,
          real-world applications — from AI-driven platforms to life-saving tools.
        </motion.p>

        {/* Project cards grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
