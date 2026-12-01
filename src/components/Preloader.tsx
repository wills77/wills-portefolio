import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

const DURATION_MS = 8000;

export function Preloader({ onComplete }: PreloaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const radius = 148;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / DURATION_MS, 1);
      // Smooth ease-in-out curve for the 8s draw
      const eased =
        ratio < 0.5 ? 2 * ratio * ratio : 1 - Math.pow(-2 * ratio + 2, 2) / 2;

      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setIsExiting(true);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (!isExiting) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 550);
    return () => window.clearTimeout(timer);
  }, [isExiting, onComplete]);

  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] px-6 select-none"
          role="dialog"
          aria-label="Écran de chargement du portfolio"
        >
          {/* Central golden circle + Name & Title */}
          <div className="relative flex items-center justify-center w-[320px] h-[320px] sm:w-[370px] sm:h-[370px]">
            <svg
              className="absolute inset-0 w-full h-full -rotate-90"
              viewBox="0 0 320 320"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="goldRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF4D2" />
                  <stop offset="50%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#9A7320" />
                </linearGradient>
              </defs>
              {/* Track circle */}
              <circle
                cx="160"
                cy="160"
                r={radius}
                fill="none"
                stroke="rgba(212, 175, 55, 0.14)"
                strokeWidth="1.5"
              />
              {/* Animated progressive golden circle */}
              <circle
                cx="160"
                cy="160"
                r={radius}
                fill="none"
                stroke="url(#goldRingGradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={shouldReduceMotion ? 0 : strokeDashoffset}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col items-center text-center px-8"
            >
              <span className="font-mono text-xs tracking-[0.22em] text-[#D4AF37] tabular-nums mb-3">
                {String(progress).padStart(2, '0')}%
              </span>

              <h1 className="font-display text-xl sm:text-2xl font-semibold tracking-tight leading-snug bg-gradient-to-r from-[#FFF8EB] via-[#E8C872] to-[#C89B3C] bg-clip-text text-transparent">
                {PROFILE.firstName}
                <span className="block mt-0.5">{PROFILE.lastName}</span>
              </h1>

              <div className="w-10 h-px bg-[#D4AF37]/40 my-3.5" aria-hidden="true" />

              <p className="text-xs sm:text-sm text-[#D6D0C4] font-medium leading-relaxed max-w-[230px]">
                {PROFILE.title}
              </p>
              <p className="text-[11px] text-[#9C9487] mt-1">
                Master Big Data & IA
              </p>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={() => setIsExiting(true)}
            className="mt-10 text-xs font-medium text-[#9C9487] hover:text-[#E8C872] transition-colors duration-200 underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/70 rounded px-2 py-1"
          >
            Accéder au portfolio
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
