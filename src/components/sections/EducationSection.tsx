import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Building2, Calendar, CheckCircle2, GraduationCap } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';

export const EducationSection: React.FC = () => {
  const { education } = personalInfo;

  return (
    <section id="education" className="relative py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation in"
          highlight="Computer Science."
          subtitle="Formal undergraduate study strengthening software architecture, algorithms, databases, and applied computational thinking."
        />

        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2 w-[2px] rounded-full bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-400 sm:left-4"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[25px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-violet-500 bg-[var(--bg-primary)] shadow-[0_0_12px_rgba(139,92,246,0.65)] dark:border-violet-400 sm:-left-[33px]"
            >
              <span className="h-2 w-2 rounded-full bg-violet-500 dark:bg-violet-400" />
            </span>

            <TiltCard
              spotlightColor="rgba(139, 92, 246, 0.18)"
              maxTilt={4}
              className="glass-panel border-gradient rounded-3xl p-6 sm:p-9"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 via-violet-600/20 to-cyan-500/20 text-blue-500 ring-1 ring-blue-500/30 dark:text-cyan-300">
                    <GraduationCap className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-violet-500/30 bg-violet-500/15 px-3 py-0.5 font-mono text-xs font-semibold text-violet-700 dark:text-violet-300">
                        Undergraduate Degree
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                        {education.duration}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                      {education.degree}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Building2 className="h-4 w-4 text-blue-500 dark:text-cyan-400" />
                        {education.university}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-4 w-4 text-violet-500 dark:text-violet-400" />
                        {education.college}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 rounded-2xl border border-slate-200/80 bg-slate-100/80 px-5 py-3 text-left dark:border-white/10 dark:bg-white/[0.04] lg:text-right">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Graduated {education.graduationYear}
                  </p>
                  <p className="font-display text-2xl font-bold text-gradient">
                    CGPA {education.cgpa}
                  </p>
                </div>
              </div>

              <div className="mt-7 grid gap-3 border-t border-slate-200/70 pt-6 dark:border-white/10 sm:grid-cols-3">
                {education.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-2xl border border-slate-200/70 bg-white/50 p-4 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-300 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Earlier Academic Milestones from Resume */}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {education.earlierEducation.map((edu) => (
                  <div
                    key={edu.level}
                    className="flex items-center justify-between rounded-2xl border border-slate-200/70 bg-slate-100/60 px-4 py-3 dark:border-white/10 dark:bg-white/[0.02]"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {edu.level}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {edu.board} • {edu.year}
                      </p>
                    </div>
                    <span className="rounded-lg border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-blue-600 dark:text-cyan-300">
                      {edu.score}
                    </span>
                  </div>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
