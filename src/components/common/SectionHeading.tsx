import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
}) => {
  const centered = align === 'center';
  const reducedMotion = useReducedMotionPref();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 md:mb-14 ${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1 text-xs font-medium tracking-wider text-blue-700 uppercase dark:border-cyan-400/25 dark:text-cyan-300 ${
          centered ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.6)] dark:bg-cyan-400 dark:shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
        {eyebrow}
      </div>

      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
        {title}{' '}
        {highlight && <span className="text-gradient animate-gradient-shift">{highlight}</span>}
      </h2>

      <motion.div
        aria-hidden="true"
        initial={reducedMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className={`mt-3.5 h-[2px] w-20 origin-left rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 ${
          centered ? 'mx-auto origin-center' : ''
        }`}
      />

      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
