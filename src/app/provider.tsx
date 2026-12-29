import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'motion/react';
import { useState, type ReactNode } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import { ErrorFallback } from '@/components/ui/error-fallback';
import { queryClientConfig } from '@/lib/react-query';

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [queryClient] = useState(() => new QueryClient(queryClientConfig));

  return (
    <ErrorBoundary
      fallbackRender={() => (
        <div className="flex min-h-dvh items-center justify-center bg-violet-600 p-6">
          <ErrorFallback onRetry={() => window.location.reload()} />
        </div>
      )}
    >
      <QueryClientProvider client={queryClient}>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};
