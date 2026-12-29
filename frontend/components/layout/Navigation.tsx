'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { RevealLayer } from '@/components/RevealLayer';

interface NavigationProps {
  minimal?: boolean;
}

export function Navigation({ minimal = false }: NavigationProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const threshold = 40;
    let wasScrolled = window.scrollY > threshold;
    setIsScrolled(wasScrolled);

    const handleScroll = () => {
      const nowScrolled = window.scrollY > threshold;
      if (nowScrolled !== wasScrolled) {
        wasScrolled = nowScrolled;
        setIsScrolled(nowScrolled);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        data-scrolled={isScrolled ? 'true' : 'false'}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div aria-hidden className="header-glass" />
        <nav className="max-w-7xl mx-auto flex items-center justify-between relative">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <motion.div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)' }}
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-6 h-6" style={{ color: 'var(--accent-on-accent)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5z" />
                <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5z" />
              </svg>
            </motion.div>
            <span className="font-display text-xl font-bold text-theme-primary">
              Sonic<span data-reveal-text="pink" style={{ paddingBottom: '0.1em' }}>Match</span>
            </span>
          </Link>

          {/* Desktop nav */}
          {!minimal && (
            <div className="hidden md:flex items-center gap-8">
              <NavLink href="/browse" active={pathname === '/browse'}>
                Browse All
              </NavLink>
              <NavLink href="/compare" active={pathname === '/compare'}>
                Compare
              </NavLink>
            </div>
          )}

          {/* CTA + Theme Toggle */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <ThemeToggle />

            {!minimal && (
              <Link href="/find-my-sound">
                <motion.div
                  data-reveal="lime"
                  className="hidden sm:flex relative items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm"
                  style={{
                    backgroundColor: 'var(--btn-primary-bg)',
                    color: 'var(--btn-primary-text)',
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Find My Sound
                  <RevealLayer>Find My Sound</RevealLayer>
                </motion.div>
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg transition-colors"
              style={{ color: 'var(--text-primary)' }}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {isMobileMenuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
            data-lenis-prevent
          >
            <div
              className="absolute inset-0"
              style={{ backgroundColor: 'var(--bg-primary)' }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="absolute right-0 top-0 bottom-0 w-72 p-6 pt-20"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderLeft: '1px solid var(--border-primary)',
              }}
            >
              <div className="space-y-4">
                <MobileNavLink href="/browse" onClick={() => setIsMobileMenuOpen(false)}>
                  Browse All
                </MobileNavLink>
                <MobileNavLink href="/compare" onClick={() => setIsMobileMenuOpen(false)}>
                  Compare
                </MobileNavLink>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="relative text-sm font-medium transition-colors"
      style={{ color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}
    >
      {children}
      {active && (
        <motion.div
          layoutId="nav-indicator"
          className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
          style={{ backgroundColor: 'var(--accent-primary)' }}
        />
      )}
    </Link>
  );
}

function MobileNavLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block py-3 text-lg font-medium transition-colors"
      style={{ color: 'var(--text-secondary)' }}
    >
      {children}
    </Link>
  );
}
