import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { INSTITUTION_INFO } from '../data/fieldingData';
import { FieldingLogo } from './FieldingLogo';

interface SplashScreenProps {
  visible: boolean;
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ visible, onComplete }) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const delay = prefersReducedMotion ? 200 : 1250;
    const timer = window.setTimeout(onComplete, delay);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Cargando portal del Colegio Fielding Bolivia"
          onClick={onComplete}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#1b4e23] flex flex-col items-center justify-center cursor-pointer select-none px-6"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-6 sm:gap-8"
          >
            <FieldingLogo variant="lockup-dark" />

            <div className="h-24 w-px bg-white/25" aria-hidden="true" />

            <div className="text-left">
              <div className="font-heading text-4xl sm:text-5xl font-extrabold text-white leading-none tracking-tight tabular-nums">
                6<span className="text-[#d6a427] text-2xl sm:text-3xl align-top ml-0.5">°</span>
              </div>
              <div className="mt-1 inline-block border-y border-[#d6a427]/70 py-0.5 px-1.5">
                <span className="font-heading text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#FAFAF0]">
                  AÑOS FORMANDO
                </span>
              </div>
              <div className="mt-1.5 font-heading text-xs font-semibold tracking-[0.18em] text-[#9ac29d] tabular-nums">
                {INSTITUTION_INFO.anniversarySub}
              </div>
            </div>
          </motion.div>

          {/* Subtle institutional loading arc matching reference splash */}
          <div className="mt-12" aria-hidden="true">
            <div className="w-6 h-6 rounded-full border-2 border-white/15 border-t-[#d6a427] animate-spin" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
