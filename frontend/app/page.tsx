'use client';

import { AdvancedHero } from '@/components/enhanced/AdvancedHero';
import { ParallaxFeatures } from '@/components/enhanced/ParallaxFeatures';
import { HowItWorksSection } from '@/components/enhanced/HowItWorksSection';
import { Testimonials } from '@/components/landing/Testimonials';
import { Footer } from '@/components/layout/Footer';
import { Navigation } from '@/components/layout/Navigation';
import { GlassCard } from '@/components/ui/GlassCard';
import { SmoothScroll } from '@/components/SmoothScroll';
import { EarbudsScene } from '@/components/3d/EarbudsScene';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { RevealLayer } from '@/components/RevealLayer';

export default function EnhancedLandingPage() {
  return (
    <div className="relative min-h-screen bg-theme-primary">
      <SmoothScroll />
      <EarbudsScene />
      {/* Fixed background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]">
        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <Navigation />

      {/* Hero Section with advanced animations */}
      <AdvancedHero />

      {/* Scrollable content */}
      <div className="relative z-10">
        {/* Features Section with Parallax */}
        <ParallaxFeatures />

        {/* How It Works Section */}
        <HowItWorksSection />

        {/* Example Profiles */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <Testimonials />
          </div>
        </section>

        {/* Final CTA - glass box always visible, content animates */}
        <section className="py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <GlassCard className="relative p-12 md:p-20 rounded-3xl overflow-hidden">
              <motion.div
                className="relative z-10"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              >
                <h2 className="font-display text-fluid-6xl font-bold text-theme-primary mb-6 text-balance">
                  Ready to find your <span data-reveal-text="lime" style={{ paddingBottom: '0.05em' }}>perfect sound?</span>
                </h2>
                <p className="text-fluid-lg text-theme-secondary mb-10 max-w-xl mx-auto text-balance">
                  Take our quick sound profile quiz and discover headphones matched to your
                  music taste.
                </p>
                <Link href="/wizard">
                  <motion.button
                    data-reveal="lime"
                    className="magnetic relative px-10 py-5 rounded-2xl font-semibold text-fluid-base"
                    style={{
                      backgroundColor: 'var(--btn-primary-bg)',
                      color: 'var(--btn-primary-text)',
                      boxShadow: '0 0 50px -15px var(--glow-color)',
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  >
                    <span className="flex items-center gap-3">
                      Get Started - It&apos;s Free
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
                    <RevealLayer>
                      <span className="flex items-center gap-3">
                        Get Started - It&apos;s Free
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
              </motion.div>
            </GlassCard>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
