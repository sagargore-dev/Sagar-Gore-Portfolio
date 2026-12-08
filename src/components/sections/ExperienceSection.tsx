import React, { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import {
  ExperienceKind,
  ExperienceStatusBadge,
  experienceData,
} from '../../data/portfolioData';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { OrgLogo } from '../common/OrgLogo';
import { SectionHeading } from '../common/SectionHeading';

const kindBadgeStyles: Record<ExperienceKind, string> = {
  'Active Internship':
    'border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  'On-Job Training':
    'border-cyan-500/35 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300',
  'Internship Program':
    'border-violet-500/35 bg-violet-500/15 text-violet-700 dark:text-violet-300',
  Internship:
    'border-blue-500/35 bg-blue-500/15 text-blue-700 dark:text-blue-300',
  'Document Verification':
    'border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-300',
};

const statusBadgeStyles: Record<ExperienceStatusBadge, string> = {
  'Selected & Ongoing':
    'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  Completed:
    'border-blue-500/35 bg-blue-500/10 text-blue-700 dark:text-cyan-300',
  'Training Completed':
    'border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  'Verification Only':
    'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300',
};

type FilterOption = 'All' | 'Internships' | 'Training' | 'Verification';

export const ExperienceSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();
  const [filter, setFilter] = useState<FilterOption>('All');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 30%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const filteredItems = useMemo(() => {
    if (filter === 'All') return experienceData;
    if (filter === 'Training') return experienceData.filter((e) => e.kind === 'On-Job Training');
    if (filter === 'Verification')
      return experienceData.filter((e) => e.kind === 'Document Verification');
    return experienceData.filter(
      (e) =>
        e.kind === 'Active Internship' ||
        e.kind === 'Internship Program' ||
        e.kind === 'Internship',
    );
  }, [filter]);

  return (
    <section id="experience" className="relative py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Training"
          title="Internships, on-job training &"
          highlight="verified milestones."
          subtitle="Clear distinction between selected/ongoing internships, completed internships, structured training programs, and document verification stages."
        />

        {/* Quick Transparency Filters */}
        <div className="mb-10 flex flex-wrap gap-2">
          {(['All', 'Internships', 'Training', 'Verification'] as FilterOption[]).map((opt) => {
            const active = filter === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setFilter(opt)}
                className={`relative min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'text-white'
                    : 'glass-panel text-slate-600 hover:border-blue-500/35 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="expFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 shadow-glow"
                  />
                )}
                {opt}
              </button>
            );
          })}
        </div>

        {/* Animated Timeline */}
        <div ref={containerRef} className="relative pl-6 sm:pl-10">
          {/* Static Background Track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[2px] rounded-full bg-slate-200 dark:bg-white/10 sm:left-4"
          />
          {/* Scroll-Driven Animated Line */}
          <motion.div
            aria-hidden="true"
            style={reducedMotion ? undefined : { scaleY: lineScaleY }}
            className="absolute top-2 bottom-2 left-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-400 shadow-[0_0_14px_rgba(59,130,246,0.6)] sm:left-4"
          />

          <div className="space-y-6 sm:space-y-8">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
                className="relative"
              >
                {/* Node Marker (uses theme bg-primary for clean light & dark mode rendering) */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-500 bg-[var(--bg-primary)] shadow-[0_0_12px_rgba(6,182,212,0.55)] dark:border-cyan-400 sm:-left-[33px]"
                >
                  <span className="h-2 w-2 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                </span>

                <div className="glass-panel border-gradient rounded-3xl p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-glow sm:p-7">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="flex min-w-0 items-start gap-3.5">
                      <OrgLogo id={item.id} shortMark={item.shortMark} />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${kindBadgeStyles[item.kind]}`}
                          >
                            {item.kind}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${statusBadgeStyles[item.statusBadge]}`}
                          >
                            {item.statusBadge}
                          </span>
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            {item.timelineLabel}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                          {item.organization}
                        </h3>
                        <p className="text-sm font-medium text-blue-600 dark:text-cyan-300">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <span className="self-start rounded-xl border border-slate-200/80 bg-slate-100/75 px-3 py-1 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                      {item.statusNote}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                    {item.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-slate-100/85 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
