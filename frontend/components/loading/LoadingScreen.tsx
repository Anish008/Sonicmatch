'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';

interface LoadingScreenProps {
  onComplete?: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate loading progress
    const duration = 2500; // 2.5 seconds
    const startTime = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / duration) * 100, 100);

      setProgress(newProgress);

      if (newProgress < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        setTimeout(() => {
          setIsComplete(true);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => {
              onComplete?.();
            }, 800);
          }, 400);
        }, 300);
      }
    };

    requestAnimationFrame(updateProgress);

    // Animate logo on mount
    if (logoRef.current) {
      gsap.fromTo(
        logoRef.current.children,
        {
          opacity: 0,
          y: 20,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'expo.out',
          delay: 0.2,
        }
      );
    }
  }, [onComplete]);

  if (isExiting) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[99999] bg-sonic-black flex items-center justify-center overflow-hidden"
      >
        {/* Background gradient mesh */}
        <div className="absolute inset-0 opacity-30">
          <motion.div
            className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[120px]"
            style={{
              background: 'radial-gradient(circle, rgba(172, 255, 70, 0.2) 0%, transparent 70%)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[800px] h-[800px] rounded-full blur-[140px]"
            style={{
              background: 'radial-gradient(circle, rgba(255, 45, 85, 0.15) 0%, transparent 70%)',
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        {/* Content container */}
        <div className="relative z-10 w-full max-w-2xl px-6">
          {/* Logo */}
          <div ref={logoRef} className="text-center mb-16">
            <motion.div
              className="inline-flex items-center gap-3 mb-4"
              animate={isComplete ? { scale: 1.05 } : {}}
              transition={{ duration: 0.3 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sonic-lime to-sonic-lime/80 flex items-center justify-center shadow-glow-lg shadow-sonic-lime/40">
                <svg
                  className="w-10 h-10 text-sonic-black"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                  <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5z" />
                  <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5z" />
                </svg>
              </div>
            </motion.div>
            <h1 className="font-display text-fluid-6xl font-bold text-white mb-2">
              Sonic<span className="text-gradient-lime">Match</span>
            </h1>
            <p className="text-fluid-base text-white/50 font-light">
              Finding your perfect sound
            </p>
          </div>

          {/* Progress bar */}
          <div className="relative">
            {/* Track */}
            <div className="relative h-1 bg-white/10 rounded-full overflow-hidden">
              {/* Fill */}
              <motion.div
                ref={progressBarRef}
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-sonic-lime to-sonic-lime/80 rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
              </motion.div>

              {/* Progress indicator dot */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-sonic-lime rounded-full shadow-glow shadow-sonic-lime/60"
                style={{ left: `${progress}%` }}
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </div>

            {/* Percentage */}
            <motion.div
              className="mt-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.span
                key={Math.floor(progress)}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-fluid-4xl font-display font-bold text-gradient-lime"
              >
                {Math.floor(progress)}%
              </motion.span>
            </motion.div>
          </div>

          {/* Loading message */}
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <AnimatePresence mode="wait">
              {progress < 30 && (
                <motion.p
                  key="initializing"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-sm text-white/40 font-light tracking-wide"
                >
                  Initializing audio engine...
                </motion.p>
              )}
              {progress >= 30 && progress < 70 && (
                <motion.p
                  key="loading"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-sm text-white/40 font-light tracking-wide"
                >
                  Loading headphone database...
                </motion.p>
              )}
              {progress >= 70 && progress < 100 && (
                <motion.p
                  key="calibrating"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-sm text-white/40 font-light tracking-wide"
                >
                  Calibrating recommendation system...
                </motion.p>
              )}
              {progress === 100 && (
                <motion.p
                  key="ready"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-sm text-sonic-lime font-medium tracking-wide"
                >
                  Ready! ✨
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Noise texture */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-noise" />
      </motion.div>
    </AnimatePresence>
  );
}
