import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export const CustomCursor: React.FC = () => {
  const reducedMotion = useReducedMotionPref();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!finePointer) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [data-interactive="true"]');
      const labeled = target?.closest('[data-cursor-label]') as HTMLElement | null;
      setHovering(Boolean(interactive));
      setCursorLabel(labeled?.dataset.cursorLabel ?? null);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY, reducedMotion]);

  if (!enabled || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      <motion.div
        className="fixed top-0 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.85)]"
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: hovering ? 0.65 : 1 }}
        transition={{ duration: 0.14 }}
      />
      <motion.div
        className="fixed top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-blue-400/50 bg-blue-500/5 backdrop-blur-[1px]"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: cursorLabel ? 56 : hovering ? 44 : 28,
          height: cursorLabel ? 56 : hovering ? 44 : 28,
          borderColor: hovering ? 'rgba(34, 211, 238, 0.78)' : 'rgba(59, 130, 246, 0.45)',
          backgroundColor: cursorLabel ? 'rgba(8, 9, 13, 0.72)' : 'rgba(59, 130, 246, 0.05)',
        }}
        transition={{ duration: 0.18 }}
      >
        {cursorLabel && (
          <span className="font-mono text-[9px] font-semibold tracking-wider text-cyan-300 uppercase">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </div>
  );
};
