import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Compass, Cpu, GraduationCap, Server, Sparkles } from 'lucide-react';
import { personalInfo, verifiedStats } from '../../data/portfolioData';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ target, suffix = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reducedMotion = useReducedMotionPref();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setCount(target);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, reducedMotion]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const interestIcons = [Compass, Server, Sparkles, Cpu];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering practical software with"
          highlight="clarity & intelligence."
          subtitle="Focused on building clean full-stack architectures, dependable backend systems, and practical AI/ML workflows."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Bio + Academic Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-panel border-gradient rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[17px]">
              {personalInfo.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              <p className="border-l-2 border-cyan-400/70 pl-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {personalInfo.professionalSummary}
              </p>
            </div>

            {/* Education Summary Pill */}
            <div className="mt-7 rounded-2xl border border-slate-200/80 bg-slate-100/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {personalInfo.education.degree} ({personalInfo.education.duration})
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {personalInfo.education.university} • {personalInfo.education.college}
                  </p>
                </div>
              </div>
            </div>

            {/* Interests Pills */}
            <div className="mt-7">
              <p className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Core Engineering &amp; Research Interests
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {personalInfo.interests.map((interest, idx) => {
                  const Icon = interestIcons[idx % interestIcons.length];
                  return (
                    <div
                      key={interest}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/60 px-3.5 py-2.5 text-sm font-medium text-slate-800 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
                    >
                      <Icon className="h-4 w-4 text-blue-500 dark:text-cyan-400" />
                      <span>{interest}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Verified Achievement Counters */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {verifiedStats.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="h-full"
              >
                <TiltCard
                  spotlightColor={
                    idx % 2 === 0 ? 'rgba(59, 130, 246, 0.18)' : 'rgba(139, 92, 246, 0.18)'
                  }
                  className="glass-panel border-gradient flex h-full flex-col justify-between rounded-2xl p-6"
                >
                  <span className="font-mono text-[11px] tracking-wider text-blue-600 uppercase dark:text-cyan-300">
                    0{idx + 1} // Verified
                  </span>
                  <div className="my-4">
                    <p className="font-display text-4xl font-bold tracking-tight text-gradient sm:text-[2.65rem]">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                      {stat.label}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{stat.sublabel}</p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
