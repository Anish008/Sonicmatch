'use client';

import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { ParallaxSection } from '@/components/animations/ParallaxSection';

const features = [
  {
    icon: '🎵',
    title: 'Music-First Matching',
    description: 'Our AI analyzes your listening habits across genres, tempo, and sound preferences to find headphones perfectly tuned to your taste.',
  },
  {
    icon: '🔍',
    title: 'Smart Sound Profiling',
    description: 'Advanced acoustic analysis matches headphone frequency response to your preferred sound signature - bass, mids, or treble focused.',
  },
  {
    icon: '📊',
    title: 'Real Review Citations',
    description: 'Every recommendation is backed by citations from expert reviews and user feedback, so you know exactly why we suggest each option.',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast Results',
    description: 'Get personalized recommendations in seconds with our optimized RAG system powered by vector search and LLM reasoning.',
  },
];

export function ParallaxFeatures() {
  return (
    <section id="features" className="relative py-32 px-6 overflow-hidden">
      {/* Background elements - subtle */}
      <div className="absolute inset-0 pointer-events-none">
        <ParallaxSection speed={0.3} className="absolute top-20 right-0 w-96 h-96">
          <div
            className="w-full h-full rounded-full blur-[100px]"
            style={{ background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 70%)', opacity: 0.1 }}
          />
        </ParallaxSection>
        <ParallaxSection speed={0.5} direction="down" className="absolute bottom-20 left-0 w-96 h-96">
          <div
            className="w-full h-full rounded-full blur-[100px]"
            style={{ background: 'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)', opacity: 0.08 }}
          />
        </ParallaxSection>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <ScrollReveal className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-fluid-7xl font-bold text-theme-primary mb-6 text-balance">
              Sound, <span className="text-gradient-lime">Personalized</span>
            </h2>
            <p className="text-fluid-xl text-theme-secondary max-w-2xl mx-auto text-balance">
              Our AI analyzes your music taste across dozens of dimensions to find
              headphones that complement exactly how you listen.
            </p>
          </motion.div>
        </ScrollReveal>

        {/* Feature grid - glass boxes always visible, content animates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <motion.div
                className="relative p-8 rounded-3xl overflow-hidden h-full glass"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Hover glow effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: 'linear-gradient(135deg, var(--glass-bg) 0%, transparent 100%)' }}
                />

                {/* Animated content */}
                <motion.div
                  className="relative z-10"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: [0.19, 1, 0.22, 1] }}
                >
                  {/* Icon */}
                  <motion.div
                    className="text-5xl mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                  >
                    {feature.icon}
                  </motion.div>

                  <h3 className="font-display text-fluid-2xl font-bold text-theme-primary mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-fluid-base text-theme-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
