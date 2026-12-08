import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass, FolderKanban, Home, Mail, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <main
      id="main-content"
      className="relative mx-auto flex min-h-[82vh] max-w-3xl flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-16 text-center"
    >
      <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass-panel-strong border-gradient relative z-10 w-full rounded-3xl p-8 shadow-2xl sm:p-12"
      >
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 font-mono text-xs font-medium text-blue-600 dark:text-cyan-300">
          <Terminal className="h-3.5 w-3.5" />
          <span>404 // Route Not Found</span>
        </div>

        <p className="font-display text-6xl font-bold tracking-tight text-gradient sm:text-7xl">
          404
        </p>

        <h1 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          This route isn&apos;t mapped in the portfolio.
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          The URL you navigated to may have moved or doesn&apos;t exist. Jump back to Sagar Gore&apos;s main showcase or explore featured projects.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back Home</span>
          </Link>

          <Link
            to="/#projects"
            className="glass-panel inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-500/40 hover:text-blue-600 dark:text-slate-200 dark:hover:text-cyan-300"
          >
            <FolderKanban className="h-4 w-4" />
            <span>Projects</span>
          </Link>

          <Link
            to="/#skills"
            className="glass-panel inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-500/40 hover:text-blue-600 dark:text-slate-200 dark:hover:text-cyan-300"
          >
            <Compass className="h-4 w-4" />
            <span>Skills</span>
          </Link>

          <Link
            to="/#contact"
            className="glass-panel inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-500/40 hover:text-blue-600 dark:text-slate-200 dark:hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
            <span>Contact</span>
          </Link>
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
          <Home className="h-3 w-3" />
          <span>Sagar Gore • Full Stack &amp; Data Science Portfolio</span>
        </p>
      </motion.div>
    </main>
  );
};
