import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

const SESSION_KEY = 'sg-intro-seen';

export const Preloader: React.FC = () => {
  const reducedMotion = useReducedMotionPref();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (reducedMotion || !visible) {
      setVisible(false);
      return;
    }

    const dismiss = () => {
      setVisible(false);
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore storage errors
      }
    };

    const timer = window.setTimeout(dismiss, 560);
    window.addEventListener('keydown', dismiss, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', dismiss);
    };
  }, [reducedMotion, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sg-preloader"
          aria-hidden="true"
          onClick={() => setVisible(false)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08090D] text-white"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-[#141925] shadow-[0_0_50px_-10px_rgba(59,130,246,0.55)]"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-gradient">
                SG
              </span>
              <span className="absolute -inset-1 rounded-2xl border border-blue-500/30 animate-pulse" />
            </motion.div>

            <div className="flex flex-col items-center gap-2">
              <p className="font-mono text-xs tracking-[0.28em] text-slate-400 uppercase">
                Sagar Gore • Portfolio
              </p>
              <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
