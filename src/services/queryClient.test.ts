import { describe, it, expect, vi, afterEach } from 'vitest';
import { createAppQueryClient, getCacheTtlMs } from './queryClient';

describe('queryClient', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('uses VITE_CACHE_TTL_MS when valid', () => {
    vi.stubEnv('VITE_CACHE_TTL_MS', '120000');
    expect(getCacheTtlMs()).toBe(120_000);
  });

  it('falls back to default when env is invalid', () => {
    vi.stubEnv('VITE_CACHE_TTL_MS', 'not-a-number');
    expect(getCacheTtlMs()).toBe(300_000);
  });

  it('falls back to default when env is negative', () => {
    vi.stubEnv('VITE_CACHE_TTL_MS', '-1');
    expect(getCacheTtlMs()).toBe(300_000);
  });

  it('configures QueryClient staleTime and gcTime from env', () => {
    vi.stubEnv('VITE_CACHE_TTL_MS', '45000');
    const client = createAppQueryClient();

    expect(client.getDefaultOptions().queries?.staleTime).toBe(45_000);
    expect(client.getDefaultOptions().queries?.gcTime).toBe(45_000);
  });
});
