'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollReveal } from '@/components/animations/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Share Your Music Taste',
    description: 'Select your favorite genres, adjust sound preferences, and tell us how you listen.',
    icon: '🎧',
  },
  {
    number: '02',
    title: 'AI Analysis',
    description: 'Our matching algorithm scores headphones across sound profile, use case, features, and budget to find your perfect match.',
    icon: '🤖',
  },
  {
    number: '03',
    title: 'Get Recommendations',
    description: 'Receive personalized headphone suggestions with detailed match scores and explanations.',
    icon: '✨',
  },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!pathRef.current || !sectionRef.current) return;

    const path = pathRef.current;
    const pathLength = path.getTotalLength();

    // Set up the starting position
    path.style.strokeDasharray = `${pathLength}`;
    path.style.strokeDashoffset = `${pathLength}`;

    // Animate the path on scroll
    gsap.to(path, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === sectionRef.current) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden bg-gradient-to-b from-transparent via-sonic-pink/5 to-transparent"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="text-center mb-24">
          <h2 className="font-display text-fluid-7xl font-bold text-white mb-6 text-balance">
            How It <span data-reveal-text="pink" style={{ paddingBottom: '0.05em' }}>Works</span>
          </h2>
          <p className="text-fluid-xl text-white/60 max-w-2xl mx-auto text-balance">
            Three simple steps to finding your perfect sound
          </p>
        </ScrollReveal>

        <div className="relative">
          {/* Connecting path (hidden on mobile) */}
          <svg
            className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 hidden lg:block"
            viewBox="0 0 10 800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              ref={pathRef}
              d="M5 0 L5 800"
              stroke="url(#gradient)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(172, 255, 70, 0.5)" />
                <stop offset="50%" stopColor="rgba(255, 45, 85, 0.5)" />
                <stop offset="100%" stopColor="rgba(172, 255, 70, 0.5)" />
              </linearGradient>
            </defs>
          </svg>

          {/* Steps */}
          <div className="space-y-24">
            {steps.map((step, index) => (
              <ScrollReveal
                key={index}
                delay={index * 0.15}
                y={100}
              >
                <div
                  className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                    index % 2 === 0 ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <motion.div
                    className="flex-1 text-center lg:text-left"
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: index * 0.15 }}
                  >
                    <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4">
                      <span className="text-fluid-sm text-sonic-lime font-mono font-bold">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="font-display text-fluid-4xl font-bold text-white mb-4">
                      {step.title}
                    </h3>
                    <p className="text-fluid-lg text-white/70 leading-relaxed max-w-md mx-auto lg:mx-0">
                      {step.description}
                    </p>
                  </motion.div>

                  {/* Icon circle */}
                  <motion.div
                    className="relative flex-shrink-0"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.15 + 0.2,
                      type: 'spring',
                      stiffness: 200,
                    }}
                  >
                    <div className="relative w-48 h-48 lg:w-56 lg:h-56">
                      {/* Rotating ring */}
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-dashed border-white/20"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      />

                      {/* Icon container */}
                      <motion.div
                        className="absolute inset-4 rounded-full bg-gradient-to-br from-sonic-lime/20 to-sonic-pink/20
                                   backdrop-blur-sm border border-white/10 flex items-center justify-center"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                      >
                        <span className="text-7xl lg:text-8xl">{step.icon}</span>

                        {/* Glow effect */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sonic-lime/10 to-sonic-pink/10 blur-xl" />
                      </motion.div>

                      {/* Pulse ring */}
                      <motion.div
                        className="absolute inset-0 rounded-full border border-sonic-lime/30"
                        animate={{
                          scale: [1, 1.2],
                          opacity: [0.5, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeOut',
                        }}
                      />
                    </div>
                  </motion.div>

                  {/* Empty space for layout balance */}
                  <div className="flex-1 hidden lg:block" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
