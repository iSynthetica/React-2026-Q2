import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { buildDetailsUrl, toCsv } from './csv';
import { type CharacterListItem } from '../types';

const spock: CharacterListItem = {
  uid: 'CHMA0000218033',
  name: 'Spock',
  description: 'Vulcan science officer',
};

describe('buildDetailsUrl', () => {
  beforeEach(() => {
    vi.stubGlobal('location', {
      origin: 'http://localhost:5173',
      pathname: '/',
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('builds an in-app details URL from the current origin and pathname', () => {
    expect(buildDetailsUrl(spock.uid)).toBe(
      'http://localhost:5173/?details=CHMA0000218033'
    );
  });
});

describe('toCsv', () => {
  beforeEach(() => {
    vi.stubGlobal('location', {
      origin: 'http://localhost:5173',
      pathname: '/',
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns header and rows for normal values', () => {
    const csv = toCsv([spock]);

    expect(csv).toBe(
      'name,description,detailsUrl,uid\n' +
        'Spock,Vulcan science officer,http://localhost:5173/?details=CHMA0000218033,CHMA0000218033'
    );
  });

  it('escapes commas, quotes, and line breaks', () => {
    const csv = toCsv([
      {
        uid: '1',
        name: 'Kirk, James',
        description: 'Says "Boldly go"\nand explore',
      },
    ]);

    expect(csv).toContain('"Kirk, James"');
    expect(csv).toContain('"Says ""Boldly go""\nand explore"');
  });

  it('returns only the header for an empty list', () => {
    expect(toCsv([])).toBe('name,description,detailsUrl,uid\n');
  });
});
