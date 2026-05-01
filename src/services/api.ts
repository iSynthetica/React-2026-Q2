import { type ApiResponse, type Pokemon } from '../types';

const BASE_URL = 'https://pokeapi.co/api/v2';
const FETCH_LIMIT = 1500;

export async function fetchPokemons(search: string): Promise<Pokemon[]> {
  const response = await fetch(
    `${BASE_URL}/pokemon?limit=${FETCH_LIMIT}&offset=0`
  );

  if (!response.ok) {
    throw new Error(`Error ${response.status}: Failed to fetch pokémons`);
  }

  const data: ApiResponse = await response.json();

  if (!search.trim()) {
    return data.results;
  }

  const filtered = data.results.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  if (filtered.length === 0) {
    throw new Error(`No pokémons found for "${search}"`);
  }

  return filtered;
}
