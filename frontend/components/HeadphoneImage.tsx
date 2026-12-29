'use client';

import { HeadphoneArt } from './HeadphoneArt';

/**
 * Unified headphone image component.
 * Uses SVG illustrations for all headphones - consistent, theme-aware, no licensing issues.
 */

interface HeadphoneImageProps {
  headphoneId?: number;
  brand?: string;
  model?: string;
  type?: string;
  bassLevel?: string;
  soundProfile?: string;
  hasANC?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function HeadphoneImage({
  headphoneId,
  brand,
  model,
  type = 'Over-ear',
  bassLevel = 'Medium',
  soundProfile = 'Balanced',
  hasANC = false,
  className = '',
  size = 'md',
}: HeadphoneImageProps) {
  // Generate a stable ID from brand+model if headphoneId not provided
  const id = headphoneId ?? hashString(`${brand}-${model}`);

  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-40 h-40',
    lg: 'w-64 h-64',
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <HeadphoneArt
        type={type}
        headphoneId={id}
        bassLevel={bassLevel}
        soundProfile={soundProfile}
        hasANC={hasANC}
        className="w-full h-full"
      />
    </div>
  );
}

// Simple hash for deterministic ID from string
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash = hash & hash;
  }
  return Math.abs(hash);
}

export default HeadphoneImage;
