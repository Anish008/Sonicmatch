'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const EarbudsBackground = dynamic(() => import('../EarbudsBackground'), {
  ssr: false,
  loading: () => null,
});

function hasWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl') || canvas.getContext('webgl2'));
  } catch {
    return false;
  }
}

export function EarbudsScene() {
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    setCanRender(hasWebGL());
  }, []);

  if (!canRender) return null;

  return <EarbudsBackground />;
}
