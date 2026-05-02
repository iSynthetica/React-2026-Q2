export interface Pokemon {
  name: string;
  url: string;
}

export interface PokemonDetail {
  name: string;
  id: number;
  base_experience: number;
}

export interface ApiResponse {
  count: number;
  results: Pokemon[];
}

export interface AppState {
  items: Pokemon[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
}

export interface SearchProps {
  initialTerm: string;
  onSearch: (term: string) => void;
}

export interface SearchState {
  inputValue: string;
}

export interface CardListProps {
  items: Pokemon[];
}

export interface CardProps {
  name: string;
  id: number | null;
  url: string;
}
