import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchCharacters } from './api';

describe('fetchCharacters', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('uses GET when search term is empty', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({ characters: [] }),
    } as Response);

    await fetchCharacters('   ');

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0];
    expect(String(url)).toContain('/character/search?pageNumber=0&pageSize=20');
    expect((options as RequestInit).method).toBe('GET');
  });

  it('uses POST with trimmed name when search term exists', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({ characters: [] }),
    } as Response);

    await fetchCharacters('  Spock  ');

    const [, options] = fetchMock.mock.calls[0];
    const req = options as RequestInit;

    expect(req.method).toBe('POST');
    expect(req.headers).toEqual({
      'Content-Type': 'application/x-www-form-urlencoded',
    });

    const body = req.body as URLSearchParams;
    expect(body.get('name')).toBe('Spock');
  });

  it('throws with status code when response is not ok', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
    } as Response);

    await expect(fetchCharacters('Spock')).rejects.toThrow(
      'Error 500: Failed to load characters'
    );
  });

  it('maps characters to list items with generated description', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        characters: [
          {
            uid: 'abc',
            name: 'Spock',
            gender: 'Male',
            yearOfBirth: 2230,
            placeOfBirth: 'Vulcan',
            deceased: false,
          },
        ],
      }),
    } as Response);

    const result = await fetchCharacters('Spock');

    expect(result).toEqual([
      {
        uid: 'abc',
        name: 'Spock',
        description: 'Gender: Male · b. 2230 · Born: Vulcan',
      },
    ]);
  });

  it('returns fallback description when no details exist', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        characters: [{ uid: 'x1', name: 'Unknown' }],
      }),
    } as Response);

    const result = await fetchCharacters('Unknown');

    expect(result[0].description).toBe('No additional details in this record.');
  });
});
