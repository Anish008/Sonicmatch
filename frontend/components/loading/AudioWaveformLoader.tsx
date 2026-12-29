'use client';

import { motion } from 'framer-motion';

interface AudioWaveformLoaderProps {
  bars?: number;
}

export function AudioWaveformLoader({ bars = 5 }: AudioWaveformLoaderProps) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {Array.from({ length: bars }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-gradient-to-t from-sonic-lime to-sonic-lime/50 rounded-full"
          animate={{
            height: [8, 24, 8],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  );
}
