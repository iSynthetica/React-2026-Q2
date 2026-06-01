import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useCharacterQuery } from './useCharacterQuery';
import { fetchCharacterByUid } from '../../services/api';
import { createQueryWrapper } from '../../test/queryTestUtils';

vi.mock('../../services/api', () => ({
  fetchCharacterByUid: vi.fn(),
}));

const mockedFetchCharacterByUid = vi.mocked(fetchCharacterByUid);

const detail = {
  uid: 'abc',
  name: 'Spock',
  description: 'Vulcan',
  performerCount: 1,
  episodeCount: 2,
  occupationNames: ['Science Officer'],
};

describe('useCharacterQuery', () => {
  beforeEach(() => {
    mockedFetchCharacterByUid.mockReset();
  });

  it('does not fetch when uid is empty', () => {
    const { Wrapper } = createQueryWrapper();

    renderHook(() => useCharacterQuery(null), { wrapper: Wrapper });

    expect(mockedFetchCharacterByUid).not.toHaveBeenCalled();
  });

  it('returns loading then character data', async () => {
    mockedFetchCharacterByUid.mockResolvedValueOnce(detail);

    const { Wrapper } = createQueryWrapper();

    const { result } = renderHook(() => useCharacterQuery('abc'), {
      wrapper: Wrapper,
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(mockedFetchCharacterByUid).toHaveBeenCalledWith('abc');
    expect(result.current.character?.name).toBe('Spock');
  });

  it('returns error when fetch fails', async () => {
    mockedFetchCharacterByUid.mockRejectedValueOnce(new Error('Not found'));

    const { Wrapper } = createQueryWrapper();

    const { result } = renderHook(() => useCharacterQuery('abc'), {
      wrapper: Wrapper,
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error?.message).toBe('Not found');
    expect(result.current.character).toBeNull();
  });
});
