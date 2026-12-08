import React from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  BarChart2,
  Bot,
  Coffee,
  Cpu,
  ServerCog,
} from 'lucide-react';
import { learningTopicsData } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';

const topicIcons = [BarChart2, Cpu, Bot, Atom, ServerCog, Coffee];

export const LearningSection: React.FC = () => {
  return (
    <section id="learning" className="relative py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Continuous Growth"
          title="Currently learning &"
          highlight="deepening mastery."
          subtitle="Expanding depth across intelligent data systems, production React architecture, scalable backend engineering, and Java Full Stack."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {learningTopicsData.map((topic, idx) => {
            const Icon = topicIcons[idx % topicIcons.length];
            return (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="h-full"
              >
                <TiltCard
                  spotlightColor={
                    topic.accent === 'violet'
                      ? 'rgba(139, 92, 246, 0.18)'
                      : 'rgba(6, 182, 212, 0.18)'
                  }
                  maxTilt={5}
                  className="glass-panel border-gradient group flex h-full flex-col justify-between rounded-3xl p-6 transition-shadow hover:shadow-glow"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-100/80 text-blue-600 transition-transform duration-300 group-hover:scale-110 dark:border-white/10 dark:bg-white/[0.05] dark:text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan-700 dark:text-cyan-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                        Active Focus
                      </span>
                    </div>

                    <p className="mt-4 font-mono text-[11px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      {topic.domain}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                      {topic.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {topic.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-4 dark:border-white/10">
                    {topic.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md border border-slate-200 bg-slate-100/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
