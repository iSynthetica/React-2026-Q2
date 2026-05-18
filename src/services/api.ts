import {
  type CharacterDetail,
  type CharacterDetailResponse,
  type CharacterListItem,
  type CharacterSearchResponse,
  type FetchCharactersResult,
  type StapiCharacter,
  type StapiCharacterDetail,
} from '../types';

const PAGE_SIZE = 20;

const API_BASE = 'https://stapi.co/api';

const SEARCH_URL = `${API_BASE}/v1/rest/character/search`;

const CHARACTER_URL = `${API_BASE}/v1/rest/character`;

function buildCharacterDescription(c: StapiCharacter): string {
  const parts: string[] = [];
  if (c.gender) parts.push(`Gender: ${c.gender}`);
  if (c.yearOfBirth != null) parts.push(`b. ${c.yearOfBirth}`);
  if (c.placeOfBirth) parts.push(`Born: ${c.placeOfBirth}`);
  if (c.deceased === true) parts.push('Deceased');
  if (c.hologram) parts.push('Hologram');
  if (c.mirror) parts.push('Mirror universe');
  if (c.alternateReality) parts.push('Alternate reality');
  if (c.fictionalCharacter) parts.push('Fictional (in-universe)');
  return parts.length > 0
    ? parts.join(' · ')
    : 'No additional details in this record.';
}

function toListItems(characters: StapiCharacter[]): CharacterListItem[] {
  return characters.map((c) => ({
    uid: c.uid,
    name: c.name,
    description: buildCharacterDescription(c),
  }));
}

function toCharacterDetail(c: StapiCharacterDetail): CharacterDetail {
  const performers = Array.isArray(c.performers) ? c.performers : [];
  const episodes = Array.isArray(c.episodes) ? c.episodes : [];
  const occupations = Array.isArray(c.occupations) ? c.occupations : [];

  return {
    uid: c.uid,
    name: c.name,
    description: buildCharacterDescription(c),
    performerCount: performers.length,
    episodeCount: episodes.length,
    occupationNames: occupations.map((o) => o.name).filter(Boolean),
  };
}

function searchQuery(pageNumber: number): string {
  const q = new URLSearchParams({
    pageNumber: String(pageNumber),
    pageSize: String(PAGE_SIZE),
  });
  return q.toString();
}

function parsePageMeta(
  data: CharacterSearchResponse,
  requestedPageNumber: number
): FetchCharactersResult['page'] {
  const apiPageNumber = data.page?.pageNumber ?? requestedPageNumber;
  const totalPages = Math.max(1, data.page?.totalPages ?? 1);

  return {
    pageNumber: apiPageNumber,
    totalPages,
  };
}

export async function fetchCharacters(
  searchTerm: string,
  pageNumber = 0
): Promise<FetchCharactersResult> {
  const safePage =
    Number.isFinite(pageNumber) && pageNumber >= 0 ? Math.floor(pageNumber) : 0;
  const query = searchQuery(safePage);
  const trimmed = searchTerm.trim();

  const response = trimmed
    ? await fetch(`${SEARCH_URL}?${query}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({ name: trimmed }),
      })
    : await fetch(`${SEARCH_URL}?${query}`, { method: 'GET' });

  if (!response.ok) {
    throw new Error(`Error ${response.status}: Failed to load characters`);
  }

  const data: CharacterSearchResponse = await response.json();
  const characters = Array.isArray(data.characters) ? data.characters : [];

  return {
    items: toListItems(characters),
    page: parsePageMeta(data, safePage),
  };
}

export async function fetchCharacterByUid(
  uid: string
): Promise<CharacterDetail> {
  const trimmed = uid.trim();
  if (!trimmed) {
    throw new Error('Error 400: Character id is required');
  }

  const query = new URLSearchParams({ uid: trimmed });
  const response = await fetch(`${CHARACTER_URL}?${query.toString()}`);

  if (!response.ok) {
    throw new Error(`Error ${response.status}: Failed to load character`);
  }

  const data: CharacterDetailResponse = await response.json();
  const character = data.character;

  if (!character?.uid) {
    throw new Error('Error 404: Character not found');
  }

  return toCharacterDetail(character);
}
