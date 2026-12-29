'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import Link from 'next/link';
import { SplitText } from '@/components/animations/SplitText';
import { RevealLayer } from '@/components/RevealLayer';

// Nav height + padding
const NAV_CLEARANCE = 'pt-24 md:pt-28';

export function AdvancedHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  useEffect(() => {
    setIsLoaded(true);

    gsap.fromTo(
      '.hero-badge',
      { opacity: 0, y: 20, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'expo.out', delay: 0.2 }
    );

    gsap.fromTo(
      '.hero-subtitle',
      { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)', opacity: 0 },
      {
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        opacity: 1,
        duration: 1.2,
        ease: 'expo.out',
        delay: 1.5,
      }
    );

    gsap.fromTo(
      '.hero-cta',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'expo.out', delay: 1.8, stagger: 0.1 }
    );
  }, []);

  return (
    <motion.section
      ref={heroRef}
      className={`relative min-h-svh flex items-center justify-center ${NAV_CLEARANCE} pb-20`}
      style={{ y, opacity, scale }}
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)]/80 via-transparent to-[var(--bg-primary)]/80">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(var(--border-primary) 1px, transparent 1px),
              linear-gradient(90deg, var(--border-primary) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div className="hero-badge inline-flex items-center gap-2 px-5 py-2.5 mb-8 rounded-full glass opacity-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-lime)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-lime)]" />
          </span>
          <span className="text-fluid-sm font-medium text-theme-secondary tracking-wide">
            AI-Powered Audio Matching
          </span>
        </motion.div>

        {/* Main headline - no overflow-hidden to allow glow */}
        <div className="relative mb-6">
          {/* Glow effect - separate layer, not clipped */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            aria-hidden="true"
            style={{
              filter: 'blur(60px)',
              opacity: 'var(--glow-strength, 0.4)',
            }}
          >
            <div
              className="w-[80%] h-[120%] rounded-full"
              style={{
                background: 'radial-gradient(ellipse at center, var(--glow-color) 0%, transparent 70%)',
              }}
            />
          </div>

          {/* Headline text */}
          <h1
            className="font-display font-bold tracking-tight text-theme-primary leading-[0.95]"
            style={{
              fontSize: 'clamp(2.5rem, min(8vw, 12vh), 7rem)',
            }}
          >
            {isLoaded && (
              <>
                <SplitText trigger="instant" delay={0.3} stagger={0.04}>
                  Find Your Perfect Sound
                </SplitText>
              </>
            )}
          </h1>

          {/* Gradient accent on "Perfect Sound" - positioned over last two words */}
          <div
            className="absolute inset-0 font-display font-bold tracking-tight leading-[0.95] pointer-events-none"
            style={{
              fontSize: 'clamp(2.5rem, min(8vw, 12vh), 7rem)',
            }}
            aria-hidden="true"
          >
            {isLoaded && (
              <span className="invisible">Find Your </span>
            )}
            {isLoaded && (
              <span className="text-gradient-lime">
                <SplitText trigger="instant" delay={0.5} stagger={0.04}>
                  Perfect Sound
                </SplitText>
              </span>
            )}
          </div>
        </div>

        {/* Subtitle */}
        <p
          className="hero-subtitle text-fluid-lg text-theme-secondary max-w-2xl mx-auto mb-10 font-light leading-relaxed text-balance"
          style={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
        >
          Tell us what you listen to. We&apos;ll find headphones that make your
          music come alive - matched by AI to your exact taste.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/wizard">
            <motion.button
              data-reveal="lime"
              className="hero-cta magnetic group relative px-8 py-4 rounded-2xl font-semibold text-fluid-base
                         opacity-0"
              style={{
                backgroundColor: 'var(--btn-primary-bg)',
                color: 'var(--btn-primary-text)',
                boxShadow: '0 0 40px -10px var(--glow-color)',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative flex items-center gap-2">
                Start Matching
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:translate-x-1 transition-transform duration-300"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
              <RevealLayer>
                <span className="flex items-center gap-2">
                  Start Matching
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </RevealLayer>
            </motion.button>
          </Link>

          <motion.button
            onClick={() => {
              document.getElementById('features')?.scrollIntoView({ block: 'start' });
            }}
            className="hero-cta magnetic group relative px-8 py-4 rounded-2xl font-semibold text-fluid-base
                       overflow-hidden opacity-0"
            style={{
              color: 'var(--btn-secondary-text)',
              border: '2px solid var(--btn-secondary-border)',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative flex items-center gap-2">
              Explore Features
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:translate-y-1 transition-transform duration-300"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </motion.button>
        </div>
      </div>

      {/* Scroll indicator - hidden on short screens */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden tall:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-theme-muted"
        >
          <span className="text-xs tracking-wider uppercase">Scroll</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
