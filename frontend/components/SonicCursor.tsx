'use client';

import { useEffect, useRef } from 'react';

// Tune these
const DOT = 6; // px
const RING = 32; // px, normal size
const RING_REVEAL = 64; // px, over a reveal button
const RING_TEXT = 90; // px, over coloured text
const FOLLOW = 0.28; // 0-1, higher = ring follows more tightly

/**
 * Dot + ring cursor. Over any element with [data-reveal] (buttons)
 * or [data-reveal-text] (coloured text) it writes the ring's
 * exact position and radius to that element, which reveals its second colour
 * only inside the ring. Styles are in sonic-cursor.css.
 */
export default function SonicCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    const ok = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ok || reduced) return;

    const root = document.documentElement;
    const active = new Set<HTMLElement>();
    let x = 0, y = 0, rx = 0, ry = 0, size = RING;
    let started = false;
    let raf = 0;
    let last = 0;

    const clear = (el: HTMLElement) => {
      el.style.setProperty('--reveal-r', '0px');
      active.delete(el);
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 16.67, 3);
      last = now;
      const under = document.elementFromPoint(x, y);
      const target = under?.closest<HTMLElement>('[data-reveal], [data-reveal-text]') ?? null;
      const text = under?.closest('input:not([type=range]), textarea, [contenteditable=true]');
      root.classList.toggle('sonic-cursor-text', !!text);
      const onText = !!target?.hasAttribute('data-reveal-text');
      root.classList.toggle('sonic-cursor-reveal', !!target && !onText);
      root.classList.toggle('sonic-cursor-reveal-text', onText);
      if (target) active.add(target);

      const k = 1 - Math.pow(1 - FOLLOW, dt);
      const goal = onText ? RING_TEXT : target ? RING_REVEAL : RING;
      rx += (x - rx) * k;
      ry += (y - ry) * k;
      size += (goal - size) * k;

      // -50% keeps both shapes centred on their point at any size
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      ring.style.width = ring.style.height = `${size}px`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;

      active.forEach((el) => {
        const b = el.getBoundingClientRect();
        const r = size / 2;
        const touching =
          rx + r > b.left && rx - r < b.right && ry + r > b.top && ry - r < b.bottom;
        if (!el.isConnected || (el !== target && !touching)) return clear(el);
        const s = el.offsetWidth ? b.width / el.offsetWidth : 1; // hover scale
        el.style.setProperty('--reveal-x', `${(rx - b.left) / s}px`);
        el.style.setProperty('--reveal-y', `${(ry - b.top) / s}px`);
        el.style.setProperty('--reveal-r', `${r / s}px`);
      });

      const settled =
        Math.abs(x - rx) + Math.abs(y - ry) + Math.abs(goal - size) < 0.1;
      raf = settled ? 0 : requestAnimationFrame(frame);
    };

    const wake = () => {
      if (!raf && started) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      x = e.clientX;
      y = e.clientY;
      if (!started) {
        started = true;
        rx = x;
        ry = y;
      }
      root.classList.add('sonic-cursor-on');
      wake();
    };
    const leave = () => {
      root.classList.remove('sonic-cursor-on');
      active.forEach(clear);
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', wake, { passive: true, capture: true });
    root.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', wake, { capture: true });
      root.removeEventListener('pointerleave', leave);
      leave();
      root.classList.remove('sonic-cursor-text', 'sonic-cursor-reveal', 'sonic-cursor-reveal-text');
    };
  }, []);

  return (
    <div aria-hidden className="sonic-cursor">
      <div ref={ringRef} className="sonic-cursor-ring" />
      <div ref={dotRef} className="sonic-cursor-dot" style={{ width: DOT, height: DOT }} />
    </div>
  );
}
