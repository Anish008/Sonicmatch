'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';

const EXAMPLES = [
  {
    label: 'Example',
    taste: 'Jazz & Acoustic',
    icon: '🎷',
    sound: 'Warm, detailed sound with natural mids',
    description: 'Prioritizes vocal clarity and instrument separation. Best with open-back headphones that have a smooth frequency response.',
  },
  {
    label: 'Example',
    taste: 'Electronic & Gaming',
    icon: '🎮',
    sound: 'Strong bass with a wide soundstage',
    description: 'Needs punchy low-end for drops and explosions, plus spatial audio for competitive gaming and immersive experiences.',
  },
  {
    label: 'Example',
    taste: 'Classical',
    icon: '🎻',
    sound: 'Neutral tuning with open, spacious sound',
    description: 'Requires accurate timbre and dynamics. Open-back designs excel at recreating concert hall acoustics.',
  },
];

export function Testimonials() {
  return (
    <div>
      {/* Heading with gradient backdrop for contrast over 3D scene */}
      <div className="relative text-center mb-12">
        {/* Dark gradient backdrop - fades out with no visible edge */}
        <div
          className="absolute inset-0 -inset-x-20 -top-10 -bottom-6 pointer-events-none"
          aria-hidden="true"
          style={{
            background: 'radial-gradient(ellipse 80% 100% at 50% 40%, var(--heading-backdrop) 0%, transparent 70%)',
          }}
        />
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-theme-primary mb-4">
            See how matching works
          </h2>
          <p className="text-lg text-theme-secondary">
            Example profiles and the sound that suits them
          </p>
        </motion.div>
      </div>

      {/* Cards - glass always visible, content animates */}
      <div className="grid md:grid-cols-3 gap-6">
        {EXAMPLES.map((example, index) => (
          <GlassCard key={example.taste} className="p-6 rounded-2xl" data-cursor="sound">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {/* Label */}
              <span className="inline-block px-2 py-0.5 text-xs font-medium rounded bg-theme-tertiary text-theme-secondary mb-4">
                {example.label}
              </span>

              {/* Icon and taste */}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{example.icon}</span>
                <h3 className="font-display text-xl font-semibold text-theme-primary">
                  {example.taste}
                </h3>
              </div>

              {/* Sound signature */}
              <p className="text-theme-primary font-medium mb-2">
                {example.sound}
              </p>

              {/* Description */}
              <p className="text-theme-secondary text-sm leading-relaxed">
                {example.description}
              </p>
            </motion.div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
