import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Mail, Sparkles } from 'lucide-react';
import * as Icons from 'lucide-react';
import { personalInfo, skills } from '../data';
import { Skill } from '../types';

const tabs = [
  { key: 'all', label: 'All Tech' },
  { key: 'languages', label: 'Languages' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'tools', label: 'DevOps & Tools' },
] as const;

type TabKey = (typeof tabs)[number]['key'];

function SkillCard({ skill, index }: { skill: Skill; index: number; key?: string }) {
  const IconComponent = (Icons as any)[skill.icon] as React.ElementType | undefined;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="glass-card p-5 group"
    >
      <div className="flex items-start gap-4 mb-4">
        {/* Icon */}
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--j-violet)]/20 to-[var(--j-cyan)]/10 border border-[var(--j-glass-border)] flex items-center justify-center flex-shrink-0 group-hover:from-[var(--j-violet)]/30 group-hover:to-[var(--j-cyan)]/20 transition-colors duration-300">
          {IconComponent ? (
            <IconComponent className="w-5 h-5 text-[var(--j-violet-light)]" />
          ) : (
            <Sparkles className="w-5 h-5 text-[var(--j-violet-light)]" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="text-[var(--j-text)] font-semibold text-sm leading-tight">
            {skill.name}
          </h4>
          <span className="inline-block mt-1.5 px-2 py-0.5 text-[0.6rem] uppercase tracking-wider font-mono rounded-full bg-[var(--j-violet)]/10 text-[var(--j-text-dim)] border border-[var(--j-glass-border)]">
            {skill.category}
          </span>
        </div>

        {/* Level percentage */}
        <span className="text-xs font-mono text-[var(--j-cyan)] opacity-80">
          {skill.level}%
        </span>
      </div>

      {/* Animated progress bar */}
      <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, var(--j-violet), var(--j-cyan))',
          }}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.08 + 0.3, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

export default function About() {
  const [activeTab, setActiveTab] = useState<TabKey>('all');

  const filteredSkills =
    activeTab === 'all'
      ? skills
      : skills.filter((s) => s.category === activeTab);

  return (
    <section id="about" className="journey-section grid-pattern">
      {/* Decorative nebula blobs */}
      <div
        className="nebula nebula-violet"
        style={{ width: '500px', height: '500px', top: '-120px', left: '-150px' }}
      />
      <div
        className="nebula nebula-cyan"
        style={{ width: '400px', height: '400px', bottom: '-100px', right: '-100px' }}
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
          Chapter 02 — The Developer
        </motion.div>

        {/* Section title */}
        <motion.h2
          className="section-title mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="gradient-text">Get To Know Me</span>
        </motion.h2>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* =================== LEFT COLUMN — Bio Card =================== */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div
              className="glass-card p-8 h-full"
              style={{ animation: 'float-subtle 6s ease-in-out infinite' }}
            >
              {/* Bio heading */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-full bg-[var(--j-violet)]" />
                <h3 className="text-lg font-display font-semibold text-[var(--j-text)]">
                  About Me
                </h3>
              </div>

              {/* Short bio */}
              <p className="text-[var(--j-text-muted)] leading-relaxed text-[0.95rem] mb-8">
                {personalInfo.shortBio}
              </p>

              {/* Divider */}
              <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--j-glass-border-hover)] to-transparent mb-6" />

              {/* Status indicator */}
              <div className="flex items-center gap-3 mb-5">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                </span>
                <span className="text-sm text-emerald-400 font-medium">
                  Available for opportunities
                </span>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 mb-3 text-[var(--j-text-muted)]">
                <MapPin className="w-4 h-4 text-[var(--j-violet-light)] flex-shrink-0" />
                <span className="text-sm">{personalInfo.location}</span>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3 text-[var(--j-text-muted)]">
                <Mail className="w-4 h-4 text-[var(--j-cyan)] flex-shrink-0" />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-sm hover:text-[var(--j-cyan)] transition-colors duration-300"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>
          </motion.div>

          {/* =================== RIGHT COLUMN — Skills =================== */}
          <div className="lg:col-span-7">
            {/* Tab filter pills */}
            <motion.div
              className="flex flex-wrap gap-2 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300 border cursor-pointer ${
                    activeTab === tab.key
                      ? 'bg-gradient-to-r from-[var(--j-violet)] to-[var(--j-cyan)] text-white border-transparent shadow-lg shadow-[var(--j-violet)]/20'
                      : 'bg-white/5 text-[var(--j-text-muted)] border-[var(--j-glass-border)] hover:border-[var(--j-glass-border-hover)] hover:text-[var(--j-text)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </motion.div>

            {/* Skills grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, index) => (
                  <SkillCard key={skill.name} skill={skill} index={index} />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
