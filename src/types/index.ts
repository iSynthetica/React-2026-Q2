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
  detailsId: string | null;
  onOpenDetails: (uid: string) => void;
}
export interface CardProps {
  name: string;
  uid: string;
  description: string;
  isActiveDetails?: boolean;
  onOpenDetails: (uid: string) => void;
}

export interface StapiPerformer {
  uid: string;
  name: string;
}

export interface StapiEpisode {
  uid: string;
  title: string;
}

export interface StapiOccupation {
  uid: string;
  name: string;
}

export interface StapiCharacterDetail extends StapiCharacter {
  performers?: StapiPerformer[];
  episodes?: StapiEpisode[];
  occupations?: StapiOccupation[];
}

export interface CharacterDetailResponse {
  character?: StapiCharacterDetail;
}

export interface CharacterDetail {
  uid: string;
  name: string;
  description: string;
  performerCount: number;
  episodeCount: number;
  occupationNames: string[];
}
