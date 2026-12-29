'use client';

import { ReactNode } from 'react';
import { LoadingProvider } from '@/components/providers/LoadingProvider';
import { TransitionCurtain } from '@/components/transitions/TransitionCurtain';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <LoadingProvider>
      <TransitionCurtain />
      {children}
    </LoadingProvider>
  );
}
