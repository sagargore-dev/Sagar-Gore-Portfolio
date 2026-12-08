import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export const BackToTop: React.FC = () => {
  const reducedMotion = useReducedMotionPref();
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const unsub = scrollYProgress.on('change', (v) => setProgress(v));
    return () => {
      window.removeEventListener('scroll', onScroll);
      unsub();
    };
  }, [scrollYProgress]);

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
          }
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.22 }}
          whileHover={reducedMotion ? undefined : { y: -3 }}
          whileTap={reducedMotion ? undefined : { scale: 0.94 }}
          className="glass-panel-strong fixed right-4 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-2xl text-slate-700 shadow-glow transition hover:border-blue-500/45 hover:text-blue-600 dark:text-slate-200 dark:hover:text-cyan-300 sm:right-6 sm:bottom-6"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.12"
              strokeWidth="2"
            />
            <circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="url(#backToTopGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
            <defs>
              <linearGradient id="backToTopGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
          </svg>
          <ArrowUp className="relative z-10 h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
