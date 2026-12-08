import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Cpu, ExternalLink, Github, Globe, Lock, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProjectItem } from '../../data/portfolioData';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const gallery = project?.galleryImages ?? [];
  const hasGallery = gallery.length > 0;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-black/55 text-white backdrop-blur-md transition hover:bg-black/80"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="overflow-hidden rounded-t-3xl">
              {hasGallery ? (
                <div className="bg-[#0B0E16]">
                  <img
                    src={gallery[activeSlide]?.src}
                    alt={gallery[activeSlide]?.caption || project.title}
                    className="h-60 w-full object-cover sm:h-72"
                  />
                  {gallery.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto border-t border-white/10 p-3">
                      {gallery.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setActiveSlide(i)}
                          className={`h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition ${
                            i === activeSlide
                              ? 'border-cyan-400 ring-1 ring-cyan-400'
                              : 'border-white/15 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={img.src} alt={img.caption} className="h-full w-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <ProjectThumbnail project={project} />
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-blue-500/30 bg-blue-500/15 px-3 py-1 font-mono text-xs text-blue-600 dark:text-cyan-300">
                  {project.shortCategory}
                </span>
                <span className="rounded-full border border-slate-300/70 bg-slate-100/70 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                  {project.category}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {project.detailedSummary}
              </p>

              {/* Technologies */}
              <div className="mt-6">
                <p className="mb-2 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Technology Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ y: -2, scale: 1.04 }}
                      className="rounded-lg border border-slate-200 bg-slate-100/90 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Highlights & Architecture */}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-cyan-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Main Features
                  </p>
                  <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-600 uppercase dark:text-violet-300">
                    <Cpu className="h-4 w-4" />
                    Architecture Overview
                  </p>
                  <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.architecture.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500 dark:bg-violet-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5 dark:border-white/10">
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-white shadow-glow transition hover:brightness-110 sm:text-sm"
                    >
                      <Github className="h-4 w-4" />
                      <span>View on GitHub</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-slate-300/70 bg-slate-100/70 px-4 py-2.5 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                      <Lock className="h-3.5 w-3.5" />
                      Repository Link Not Publicly Linked
                    </span>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 py-2.5 text-xs font-semibold text-blue-600 transition hover:bg-blue-500/20 dark:text-cyan-300 sm:text-sm"
                    >
                      <Globe className="h-4 w-4" />
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <Link
                    to={`/projects/${project.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300/80 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-white/15 dark:text-slate-200 dark:hover:text-cyan-300 sm:text-sm"
                  >
                    <span>Dedicated Page</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-medium text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
