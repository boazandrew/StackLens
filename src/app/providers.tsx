import type { ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>{children}</ErrorBoundary>
    </MotionConfig>
  );
}
