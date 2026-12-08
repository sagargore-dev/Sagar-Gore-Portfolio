import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export const ScrollProgress: React.FC = () => {
  const reducedMotion = useReducedMotionPref();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 shadow-[0_0_12px_rgba(59,130,246,0.65)] pointer-events-none"
      style={{ scaleX }}
    />
  );
};
