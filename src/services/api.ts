import { type ApiResponse, type Pokemon } from '../types';

const BASE_URL = 'https://pokeapi.co/api/v2';
const LIMIT = 20;

export async function fetchPokemons(search: string): Promise<Pokemon[]> {
  if (search.trim()) {
    const response = await fetch(
      `${BASE_URL}/pokemon/${search.trim().toLowerCase()}`
    );

    if (!response.ok) {
      throw new Error(`Error ${response.status}: Pokémon not found`);
    }

    const data = await response.json();
    return [{ name: data.name, url: `${BASE_URL}/pokemon/${data.id}` }];
  }

  const response = await fetch(`${BASE_URL}/pokemon?limit=${LIMIT}&offset=0`);

  if (!response.ok) {
    throw new Error(`Error ${response.status}: Failed to fetch pokémons`);
  }

  const data: ApiResponse = await response.json();
  return data.results;
}
