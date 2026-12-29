'use client';

import { ReactNode } from 'react';
import { LoadingProvider } from '@/components/providers/LoadingProvider';
import { MagneticCursor } from '@/components/ui/MagneticCursor';
import { TransitionCurtain } from '@/components/transitions/TransitionCurtain';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <LoadingProvider>
      <MagneticCursor />
      <TransitionCurtain />
      {children}
    </LoadingProvider>
  );
}
