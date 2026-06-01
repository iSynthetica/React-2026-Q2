import { QueryClient } from '@tanstack/react-query';

const DEFAULT_CACHE_TTL_MS = 300_000;

export function getCacheTtlMs(): number {
  const raw = import.meta.env.VITE_CACHE_TTL_MS;
  const parsed = Number(raw);

  if (!Number.isFinite(parsed) || parsed < 0) {
    return DEFAULT_CACHE_TTL_MS;
  }

  return parsed;
}

export function createAppQueryClient(): QueryClient {
  const cacheTtlMs = getCacheTtlMs();

  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: cacheTtlMs,
        gcTime: cacheTtlMs,
        retry: 1,
      },
    },
  });
}

export const queryClient = createAppQueryClient();
