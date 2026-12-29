'use client';

import { ReactNode, HTMLAttributes } from 'react';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section';
}

/**
 * Glass card with backdrop blur that works over 3D backgrounds.
 * NEVER animate opacity or filter on this component or its parents.
 * Animate only the children inside.
 */
export function GlassCard({ children, className = '', as: Tag = 'div', ...props }: GlassCardProps) {
  return (
    <Tag className={`glass-card ${className}`} {...props}>
      {children}
    </Tag>
  );
}
