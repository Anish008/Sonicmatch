'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

type CursorMode = 'default' | 'link' | 'sound' | 'slider' | 'text';

export function MagneticCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);
  const modeRef = useRef<CursorMode>('default');
  const isHoveringRef = useRef(false);

  // Raw pointer position (dot follows exactly)
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);

  // Ring trails with spring (quick, no bounce)
  const ringSpring = { damping: 40, stiffness: 400, mass: 0.5 };
  const ringX = useSpring(pointerX, ringSpring);
  const ringY = useSpring(pointerY, ringSpring);

  // Mode-driven values (not set on pointer move)
  const ringSize = useMotionValue(28);
  const ringScaleX = useMotionValue(1);
  const dotOpacity = useMotionValue(1);
  const fillOpacity = useMotionValue(0);
  const isVisible = useMotionValue(0);
  const isTextMode = useMotionValue(0);
  const showEqualizer = useMotionValue(0);

  // Click ripple
  const rippleScale = useMotionValue(0);
  const rippleOpacity = useMotionValue(0);

  // Springs for smooth transitions
  const ringSizeSpring = useSpring(ringSize, { damping: 25, stiffness: 300 });
  const ringScaleXSpring = useSpring(ringScaleX, { damping: 25, stiffness: 300 });
  const dotOpacitySpring = useSpring(dotOpacity, { damping: 25, stiffness: 300 });
  const fillOpacitySpring = useSpring(fillOpacity, { damping: 25, stiffness: 300 });
  const visibilitySpring = useSpring(isVisible, { damping: 25, stiffness: 300 });
  const equalizerSpring = useSpring(showEqualizer, { damping: 20, stiffness: 200 });

  // Transform ring size to CSS
  const ringWidth = useTransform(ringSizeSpring, (s) => `${s}px`);
  const ringHeight = useTransform(ringSizeSpring, (s) => `${s}px`);

  useEffect(() => {
    // Check for hover capability and reduced motion
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canHover || prefersReducedMotion) {
      return;
    }

    // Hide native cursor once custom one is active
    const style = document.createElement('style');
    style.id = 'custom-cursor-style';
    style.textContent = `
      *, *::before, *::after {
        cursor: none !important;
      }
      input, textarea, [contenteditable="true"] {
        cursor: text !important;
      }
    `;
    document.head.appendChild(style);

    const updateMode = (target: HTMLElement | null) => {
      if (!target) {
        modeRef.current = 'default';
        return;
      }

      // Text inputs - hide custom cursor
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable ||
        target.closest('input, textarea, [contenteditable="true"]')
      ) {
        modeRef.current = 'text';
        isTextMode.set(1);
        dotOpacity.set(0);
        ringSize.set(0);
        return;
      }

      isTextMode.set(0);

      // Sliders
      if (
        target.closest('input[type="range"]') ||
        target.closest('[role="slider"]') ||
        target.closest('[data-cursor="slider"]')
      ) {
        modeRef.current = 'slider';
        ringSize.set(28);
        ringScaleX.set(1.8);
        dotOpacity.set(1);
        fillOpacity.set(0.1);
        showEqualizer.set(0);
        return;
      }

      // Sound elements (headphone/genre cards)
      if (target.closest('[data-cursor="sound"]')) {
        modeRef.current = 'sound';
        ringSize.set(44);
        ringScaleX.set(1);
        dotOpacity.set(0);
        fillOpacity.set(0.15);
        showEqualizer.set(1);
        return;
      }

      // Links and buttons
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a, button, [role="button"]') ||
        target.classList.contains('magnetic')
      ) {
        modeRef.current = 'link';
        ringSize.set(44);
        ringScaleX.set(1);
        dotOpacity.set(0);
        fillOpacity.set(0.15);
        showEqualizer.set(0);
        return;
      }

      // Default
      modeRef.current = 'default';
      ringSize.set(28);
      ringScaleX.set(1);
      dotOpacity.set(1);
      fillOpacity.set(0);
      showEqualizer.set(0);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!initialized.current) {
        initialized.current = true;
        isVisible.set(1);
      }
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);

      // Update mode via delegation
      const target = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      updateMode(target);
    };

    const onPointerEnter = () => {
      if (initialized.current) {
        isVisible.set(1);
      }
    };

    const onPointerLeave = () => {
      isVisible.set(0);
    };

    const onPointerDown = (e: PointerEvent) => {
      // Click ripple
      rippleScale.set(0);
      rippleOpacity.set(0.6);
      rippleScale.set(2);
      setTimeout(() => {
        rippleOpacity.set(0);
      }, 50);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      updateMode(target);
      isHoveringRef.current = true;
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.relatedTarget as HTMLElement | null;
      if (!target || target === document.documentElement) {
        updateMode(null);
        isHoveringRef.current = false;
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('pointerenter', onPointerEnter);
    document.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('mouseover', onMouseOver, true);
    document.addEventListener('mouseout', onMouseOut, true);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerenter', onPointerEnter);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('mouseover', onMouseOver, true);
      document.removeEventListener('mouseout', onMouseOut, true);
      document.getElementById('custom-cursor-style')?.remove();
    };
  }, [pointerX, pointerY, ringSize, ringScaleX, dotOpacity, fillOpacity, isVisible, isTextMode, showEqualizer, rippleScale, rippleOpacity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Ring - trails behind */}
      <motion.div
        className="absolute"
        style={{
          x: ringX,
          y: ringY,
          opacity: visibilitySpring,
        }}
      >
        <motion.div
          className="relative -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: ringWidth,
            height: ringHeight,
            scaleX: ringScaleXSpring,
            borderWidth: '1.5px',
            borderStyle: 'solid',
            borderColor: 'var(--cursor-ring)',
            backgroundColor: 'var(--cursor-fill)',
            boxShadow: '0 0 0 1px var(--cursor-outline)',
          }}
        >
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              backgroundColor: 'var(--accent-primary)',
              opacity: fillOpacitySpring,
            }}
          />

          {/* Equalizer bars for sound mode */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center gap-[3px]"
            style={{ opacity: equalizerSpring }}
          >
            <EqualizerBar delay={0} />
            <EqualizerBar delay={0.15} />
            <EqualizerBar delay={0.3} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Dot - follows exactly */}
      <motion.div
        className="absolute"
        style={{
          x: pointerX,
          y: pointerY,
          opacity: visibilitySpring,
        }}
      >
        <motion.div
          className="w-[6px] h-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            backgroundColor: 'var(--cursor-dot)',
            opacity: dotOpacitySpring,
            boxShadow: '0 0 0 1px var(--cursor-outline)',
          }}
        />
      </motion.div>

      {/* Click ripple */}
      <motion.div
        className="absolute"
        style={{
          x: pointerX,
          y: pointerY,
        }}
      >
        <motion.div
          className="w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
          style={{
            borderColor: 'var(--accent-primary)',
            scale: rippleScale,
            opacity: rippleOpacity,
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </motion.div>
    </div>
  );
}

function EqualizerBar({ delay }: { delay: number }) {
  return (
    <motion.div
      className="w-[3px] rounded-full"
      style={{ backgroundColor: 'var(--cursor-dot)' }}
      animate={{
        height: ['6px', '14px', '8px', '12px', '6px'],
      }}
      transition={{
        duration: 0.8,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
    />
  );
}
