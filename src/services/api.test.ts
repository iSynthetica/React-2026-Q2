import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchCharacters, fetchCharacterByUid } from './api';

const emptyPage = { pageNumber: 0, pageSize: 20, totalPages: 1 };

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
      json: async () => ({ characters: [], page: emptyPage }),
    } as Response);

    const result = await fetchCharacters('   ');

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0];
    expect(String(url)).toContain('/character/search?pageNumber=0&pageSize=20');
    expect((options as RequestInit).method).toBe('GET');
    expect(result.items).toEqual([]);
    expect(result.page.totalPages).toBe(1);
  });

  it('uses POST with trimmed name when search term exists', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({ characters: [], page: emptyPage }),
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

  it('passes pageNumber in query string', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        characters: [],
        page: { pageNumber: 2, pageSize: 20, totalPages: 10 },
      }),
    } as Response);

    const result = await fetchCharacters('', 2);

    const [url] = fetchMock.mock.calls[0];
    expect(String(url)).toContain('pageNumber=2');
    expect(result.page).toEqual({ pageNumber: 2, totalPages: 10 });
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
        page: emptyPage,
      }),
    } as Response);

    const result = await fetchCharacters('Spock');

    expect(result.items).toEqual([
      {
        uid: 'abc',
        name: 'Spock',
        description: 'Gender: Male · b. 2230 · Born: Vulcan',
      },
    ]);
    expect(result.page.pageNumber).toBe(0);
    expect(result.page.totalPages).toBe(1);
  });

  it('returns fallback description when no details exist', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        characters: [{ uid: 'x1', name: 'Unknown' }],
        page: emptyPage,
      }),
    } as Response);

    const result = await fetchCharacters('Unknown');

    expect(result.items[0].description).toBe(
      'No additional details in this record.'
    );
  });
});

describe('fetchCharacterByUid', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('requests character by uid', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        character: {
          uid: 'CHMA0000215045',
          name: '0413 Theta',
          performers: [{ uid: 'p1', name: 'Actor' }],
          episodes: [{ uid: 'e1', title: 'Crossover' }],
          occupations: [{ uid: 'o1', name: 'Miner' }],
        },
      }),
    } as Response);

    const result = await fetchCharacterByUid('CHMA0000215045');

    const [url] = fetchMock.mock.calls[0];
    expect(String(url)).toContain('/v1/rest/character?');
    expect(String(url)).toContain('uid=CHMA0000215045');
    expect(result.name).toBe('0413 Theta');
    expect(result.performerCount).toBe(1);
    expect(result.episodeCount).toBe(1);
    expect(result.occupationNames).toEqual(['Miner']);
  });

  it('throws when response is not ok', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
    } as Response);

    await expect(fetchCharacterByUid('CHMA0000215045')).rejects.toThrow(
      'Error 500: Failed to load character'
    );
  });

  it('throws when character is missing in payload', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({}),
    } as Response);

    await expect(fetchCharacterByUid('CHMA0000215045')).rejects.toThrow(
      'Error 404: Character not found'
    );
  });

  it('throws when uid is empty', async () => {
    await expect(fetchCharacterByUid('   ')).rejects.toThrow(
      'Error 400: Character id is required'
    );
  });
});
