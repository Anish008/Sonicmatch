'use client';

import { useEffect, useRef, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: 'instant' | 'scroll';
}

export function SplitText({
  children,
  className = '',
  delay = 0,
  stagger = 0.03,
  trigger = 'scroll',
}: SplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const text = children;
    container.innerHTML = '';

    // Split into words
    const words = text.split(' ');
    words.forEach((word, wordIndex) => {
      const wordSpan = document.createElement('span');
      wordSpan.style.display = 'inline-block';
      wordSpan.style.overflow = 'visible';
      wordSpan.style.marginRight = '0.25em';
      wordSpan.style.verticalAlign = 'top';

      // Split word into characters
      const chars = word.split('');
      chars.forEach((char) => {
        const charSpan = document.createElement('span');
        charSpan.textContent = char;
        charSpan.style.display = 'inline-block';
        charSpan.style.transformOrigin = 'bottom';
        wordSpan.appendChild(charSpan);
      });

      container.appendChild(wordSpan);
    });

    const chars = container.querySelectorAll('span span');

    if (trigger === 'instant') {
      gsap.fromTo(
        chars,
        {
          yPercent: 100,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out',
          stagger,
          delay,
        }
      );
    } else {
      gsap.fromTo(
        chars,
        {
          yPercent: 100,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out',
          stagger,
          delay,
          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === container) {
          trigger.kill();
        }
      });
    };
  }, [children, delay, stagger, trigger]);

  return <div ref={containerRef} className={className} />;
}
