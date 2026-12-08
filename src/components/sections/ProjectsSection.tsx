import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Eye, Github, Globe, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ProjectCategory,
  ProjectItem,
  projectCategories,
  projectsData,
} from '../../data/portfolioData';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';
import { ProjectModal } from './ProjectModal';
import { ProjectThumbnail } from './ProjectThumbnail';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const reducedMotion = useReducedMotionPref();

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projectsData;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="relative py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected builds across"
          highlight="full-stack & machine learning."
          subtitle="Six engineered systems showcasing MERN e-commerce, Django & MySQL architecture, and applied Scikit-learn predictive modeling."
        />

        {/* Project Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-9 flex flex-wrap gap-2"
        >
          {projectCategories.map((category) => {
            const selected = activeCategory === category;
            const count =
              category === 'All'
                ? projectsData.length
                : projectsData.filter((p) => p.category === category).length;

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
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 shadow-glow"
                  />
                )}
                <span>{category}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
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

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                layout
                key={project.slug}
                initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
                data-cursor-label="Inspect"
                className="h-full"
              >
                <TiltCard
                  spotlightColor={
                    project.accent === 'violet'
                      ? 'rgba(139, 92, 246, 0.18)'
                      : project.accent === 'cyan'
                        ? 'rgba(6, 182, 212, 0.18)'
                        : 'rgba(59, 130, 246, 0.18)'
                  }
                  maxTilt={5}
                  className="glass-panel border-gradient group flex h-full flex-col rounded-3xl transition-shadow hover:shadow-glow"
                >
                  {/* Thumbnail Preview */}
                  <div className="relative shrink-0 overflow-hidden rounded-t-3xl border-b border-slate-200/70 dark:border-white/10">
                    <ProjectThumbnail project={project} compact />

                    {/* Hover Preview Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-black/75 px-4 py-2 text-xs font-semibold text-white shadow-lg transition hover:scale-105"
                      >
                        <Eye className="h-3.5 w-3.5 text-cyan-300" />
                        <span>Quick Inspect</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium text-blue-600 dark:text-cyan-300">
                          {project.shortCategory}
                        </span>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="rounded-full border border-slate-200/80 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                            {project.category}
                          </span>
                          <Link
                            to={`/projects/${project.slug}`}
                            aria-label={`Open ${project.title} page`}
                            className="text-slate-400 transition hover:text-blue-500 dark:hover:text-cyan-300"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>

                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.description}
                      </p>

                      {/* Animated Technology Badges */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech, techIdx) => (
                          <motion.span
                            key={tech}
                            whileHover={reducedMotion ? undefined : { y: -2, scale: 1.04 }}
                            transition={{ duration: 0.15, delay: techIdx * 0.01 }}
                            className="rounded-md border border-slate-200 bg-slate-100/85 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-4 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-white shadow-glow transition hover:brightness-110"
                      >
                        <Eye className="h-3.5 w-3.5 shrink-0" />
                        <span>View Project</span>
                      </button>

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-panel inline-flex min-h-[38px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold text-blue-600 transition hover:border-blue-500/40 dark:text-cyan-300"
                        >
                          <Globe className="h-3.5 w-3.5 shrink-0" />
                          <span>Live Demo</span>
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      )}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-panel inline-flex min-h-[38px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-500/40 hover:text-blue-600 dark:text-slate-200 dark:hover:text-cyan-300"
                        >
                          <Github className="h-3.5 w-3.5 shrink-0" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <span
                          title="Public repository URL not provided"
                          className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap rounded-xl border border-slate-200/80 bg-slate-100/60 px-3 py-2 text-[11px] font-medium text-slate-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400"
                        >
                          <Lock className="h-3 w-3 shrink-0" />
                          <span>Repo Unlinked</span>
                        </span>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
