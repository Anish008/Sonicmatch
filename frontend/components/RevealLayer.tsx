import type { ReactNode } from 'react';

/**
 * Put inside a button or link that has data-reveal="lime" or data-reveal="pink"
 * (its normal colour). Pass the same label the button shows.
 */
export function RevealLayer({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden className="reveal-layer">
      {children}
    </span>
  );
}
