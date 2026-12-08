import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Database,
  Globe,
  Server,
  Wrench,
} from 'lucide-react';
import {
  SkillCategory,
  skillCategories,
  skillsData,
} from '../../data/portfolioData';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { SectionHeading } from '../common/SectionHeading';
import { TechIcon } from '../common/TechIcon';

const categoryIconMap: Record<Exclude<SkillCategory, 'All'>, React.ElementType> = {
  Frontend: Globe,
  Backend: Server,
  Programming: Code2,
  Database: Database,
  'Data Science & AI': Brain,
  Tools: Wrench,
};

const accentBarColors = {
  blue: 'from-blue-500 to-cyan-400',
  violet: 'from-violet-500 to-fuchsia-400',
  cyan: 'from-cyan-400 to-blue-500',
} as const;

const iconSurfaceColors = {
  blue: 'border-blue-500/25 bg-blue-500/10 text-blue-600 dark:text-blue-300',
  violet: 'border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-violet-300',
  cyan: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
} as const;

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');
  const reducedMotion = useReducedMotionPref();

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return skillsData;
    return skillsData.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="skills" className="relative py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills across full-stack engineering"
          highlight="& data science."
          subtitle="Organized by architectural layer — from interactive React interfaces to Python, Django, Java backend engines, databases, and machine learning tooling."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-9 flex flex-wrap gap-2"
        >
          {skillCategories.map((category) => {
            const selected = activeCategory === category;
            const CategoryIcon =
              category === 'All' ? null : categoryIconMap[category];
            const count =
              category === 'All'
                ? skillsData.length
                : skillsData.filter((s) => s.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(category)}
                className={`relative inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                  selected
                    ? 'text-white'
                    : 'glass-panel text-slate-600 hover:border-blue-500/35 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="skillsFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 shadow-glow"
                  />
                )}
                {CategoryIcon && <CategoryIcon className="h-3.5 w-3.5 opacity-85" />}
                <span>{category}</span>
                <span
                  className={`ml-0.5 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    selected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Skill Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                layout
                key={skill.id}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.24, delay: Math.min(index * 0.015, 0.18) }}
                whileHover={reducedMotion ? undefined : { y: -4 }}
                className="glass-panel border-gradient group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-shadow hover:shadow-glow"
              >
                <div>
                  <div className="flex items-start justify-between gap-2.5">
                    <motion.div
                      whileHover={reducedMotion ? undefined : { rotate: [0, -8, 8, 0], scale: 1.08 }}
                      transition={{ duration: 0.4 }}
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform ${iconSurfaceColors[skill.accent]}`}
                    >
                      <TechIcon iconKey={skill.iconKey} className="h-5 w-5" />
                    </motion.div>
                    <span className="rounded-full border border-slate-200/80 bg-slate-100/85 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                      {skill.category}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {skill.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-[11px] font-medium text-blue-600 dark:text-cyan-300">
                      {skill.roleTag}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {skill.description}
                    </p>
                  </div>
                </div>

                {/* Qualitative Engineering Role Indicator (zero fabricated percentages) */}
                <div className="mt-4 pt-2">
                  <div className="mb-1.5 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {skill.focusLevel}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                  </div>
                  <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                    <div
                      className={`shimmer-bar relative h-full w-full rounded-full bg-gradient-to-r opacity-75 transition-opacity group-hover:opacity-100 ${accentBarColors[skill.accent]}`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
