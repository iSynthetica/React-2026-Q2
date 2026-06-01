import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { useCharactersQuery } from './useCharactersQuery';
import { fetchCharacters } from '../../services/api';
import { createQueryWrapper } from '../../test/queryTestUtils';

vi.mock('../../services/api', () => ({
  fetchCharacters: vi.fn(),
}));

const mockedFetchCharacters = vi.mocked(fetchCharacters);

describe('useCharactersQuery', () => {
  beforeEach(() => {
    mockedFetchCharacters.mockReset();
  });

  it('returns loading then data on success', async () => {
    mockedFetchCharacters.mockResolvedValueOnce({
      items: [{ uid: '1', name: 'Spock', description: 'Vulcan' }],
      page: { pageNumber: 0, totalPages: 3 },
    });

    const { Wrapper } = createQueryWrapper();

    const { result } = renderHook(() => useCharactersQuery('Spock', 0), {
      wrapper: Wrapper,
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(mockedFetchCharacters).toHaveBeenCalledWith('Spock', 0);
    expect(result.current.items).toHaveLength(1);
    expect(result.current.totalPages).toBe(3);
    expect(result.current.error).toBeNull();
  });

  it('returns error when fetch fails', async () => {
    mockedFetchCharacters.mockRejectedValueOnce(
      new Error('Error 500: Failed to load characters')
    );

    const { Wrapper } = createQueryWrapper();

    const { result } = renderHook(() => useCharactersQuery('', 0), {
      wrapper: Wrapper,
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error?.message).toBe(
      'Error 500: Failed to load characters'
    );
    expect(result.current.items).toEqual([]);
  });

  it('reuses cache for the same key without a second fetch', async () => {
    mockedFetchCharacters.mockResolvedValue({
      items: [],
      page: { pageNumber: 0, totalPages: 1 },
    });

    const { Wrapper, queryClient } = createQueryWrapper();

    const { result, unmount } = renderHook(
      () => useCharactersQuery('Kirk', 0),
      { wrapper: Wrapper }
    );

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(mockedFetchCharacters).toHaveBeenCalledTimes(1);
    unmount();

    const { result: result2 } = renderHook(
      () => useCharactersQuery('Kirk', 0),
      {
        wrapper: ({ children }) => (
          <QueryClientProvider client={queryClient}>
            {children}
          </QueryClientProvider>
        ),
      }
    );

    await waitFor(() => {
      expect(result2.current.isLoading).toBe(false);
    });

    expect(mockedFetchCharacters).toHaveBeenCalledTimes(1);
  });
});
