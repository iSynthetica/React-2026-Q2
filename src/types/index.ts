/** Raw character shape from STAPI search (subset used for display). */
export interface StapiCharacter {
  uid: string;
  name: string;
  gender?: string | null;
  yearOfBirth?: number | null;
  placeOfBirth?: string | null;
  deceased?: boolean | null;
  hologram?: boolean;
  fictionalCharacter?: boolean;
  mirror?: boolean;
  alternateReality?: boolean;
}

export interface StapiPageMeta {
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export interface CharacterSearchResponse {
  characters?: StapiCharacter[];
  page?: StapiPageMeta;
}

export interface FetchCharactersResult {
  items: CharacterListItem[];
  page: {
    pageNumber: number;
    totalPages: number;
  };
}

export interface CharacterListItem {
  uid: string;
  name: string;
  description: string;
}

export interface SearchProps {
  initialTerm: string;
  onSearch: (term: string) => void;
}

export interface CardListProps {
  items: CharacterListItem[];
}

export interface CardProps {
  name: string;
  uid: string;
  description: string;
}
