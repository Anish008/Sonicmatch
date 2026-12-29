'use client';

import { useEffect, ReactNode } from 'react';
import { LoadingScreen } from '@/components/loading/LoadingScreen';
import { useLoadingScreen } from '@/hooks/useLoadingScreen';

interface LoadingProviderProps {
  children: ReactNode;
}

export function LoadingProvider({ children }: LoadingProviderProps) {
  const { isLoading, hasShownInitialLoad, completeInitialLoad } = useLoadingScreen();

  useEffect(() => {
    // Prevent scroll during loading
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  // Show loading screen only on initial load
  if (!hasShownInitialLoad) {
    return (
      <>
        <LoadingScreen onComplete={completeInitialLoad} />
        <div style={{ visibility: 'hidden' }}>{children}</div>
      </>
    );
  }

  return <>{children}</>;
}
