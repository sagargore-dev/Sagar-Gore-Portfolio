import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Globe,
  Lock,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProjectThumbnail } from '../components/sections/ProjectThumbnail';
import { projectsData } from '../data/portfolioData';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projectsData[currentIndex] : undefined;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main id="main-content" className="mx-auto flex min-h-[75vh] max-w-4xl flex-col items-center justify-center px-4 pt-28 text-center">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Project Not Found
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          The project you requested does not exist in this portfolio.
        </p>
        <Link
          to="/#projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </main>
    );
  }

  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];
  const gallery = project.galleryImages ?? [];

  return (
    <motion.main
      id="main-content"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-5xl px-4 pt-28 pb-20 sm:px-6 lg:px-8"
    >
      <Link
        to="/#projects"
        className="glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-500/40 hover:text-blue-600 dark:text-slate-200 dark:hover:text-cyan-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Featured Projects
      </Link>

      <div className="glass-panel border-gradient mt-6 overflow-hidden rounded-3xl shadow-2xl">
        {gallery.length > 0 ? (
          <div className="bg-[#0B0E16]">
            <img
              src={gallery[activeSlide]?.src}
              alt={gallery[activeSlide]?.caption || project.title}
              className="h-64 w-full object-cover sm:h-80"
            />
            {gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto border-t border-white/10 p-3">
                {gallery.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveSlide(i)}
                    className={`h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition ${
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

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-blue-500/30 bg-blue-500/15 px-3 py-1 font-mono text-xs text-blue-600 dark:text-cyan-300">
              {project.shortCategory}
            </span>
            <span className="rounded-full border border-slate-300/70 bg-slate-100/70 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
              {project.category}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {project.detailedSummary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-200 bg-slate-100/90 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-cyan-300">
                <CheckCircle2 className="h-4 w-4" />
                Main Features
              </h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-600 uppercase dark:text-violet-300">
                <Cpu className="h-4 w-4" />
                System Architecture
              </h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {project.architecture.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500 dark:bg-violet-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-6 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
                >
                  <Github className="h-4 w-4" />
                  <span>View Repository on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-slate-300/70 bg-slate-100/80 px-4 py-2.5 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                  <Lock className="h-3.5 w-3.5" />
                  Public Repository Link Not Attached
                </span>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-500/20 dark:text-cyan-300"
                >
                  <Globe className="h-4 w-4" />
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-cyan-500 dark:text-cyan-300"
            >
              <span>Next: {nextProject.title}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.main>
  );
};
