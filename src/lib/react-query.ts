import type { DefaultOptions, QueryClientConfig } from '@tanstack/react-query';

export const queryConfig = {
  queries: {
    refetchOnWindowFocus: false,
    retry: 2,
    staleTime: 1000 * 60 * 5,
  },
} satisfies DefaultOptions;

export const queryClientConfig: QueryClientConfig = { defaultOptions: queryConfig };
