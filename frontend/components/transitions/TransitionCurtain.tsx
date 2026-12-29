'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export function TransitionCurtain() {
  const pathname = usePathname();
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => setIsTransitioning(false), 1000);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <AnimatePresence>
      {isTransitioning && (
        <>
          {/* Top curtain */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.5, ease: [0.65, 0.05, 0, 1] }}
            className="fixed top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-sonic-black to-sonic-dark
                       origin-top z-[9999] pointer-events-none"
          >
            <div className="absolute inset-0 bg-noise opacity-5" />
          </motion.div>

          {/* Bottom curtain */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.5, ease: [0.65, 0.05, 0, 1] }}
            className="fixed bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-sonic-black to-sonic-dark
                       origin-bottom z-[9999] pointer-events-none"
          >
            <div className="absolute inset-0 bg-noise opacity-5" />
          </motion.div>

          {/* Center logo reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="fixed inset-0 flex items-center justify-center z-[10000] pointer-events-none"
          >
            <div className="text-fluid-4xl font-display font-bold text-gradient-lime">
              SonicMatch
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
