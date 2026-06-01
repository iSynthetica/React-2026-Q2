import { useQuery } from '@tanstack/react-query';
import { fetchCharacters } from '../../services/api';
import { type CharacterListItem } from '../../types';
import { queryKeys } from '../../utils/queryKeys';

interface UseCharactersQueryResult {
  items: CharacterListItem[];
  totalPages: number;
  pageNumber: number;
  isLoading: boolean;
  isFetching: boolean;
  error: Error | null;
  refetch: () => Promise<unknown>;
}

export function useCharactersQuery(
  searchTerm: string,
  pageNumber: number
): UseCharactersQueryResult {
  const query = useQuery({
    queryKey: queryKeys.characters(searchTerm, pageNumber),
    queryFn: () => fetchCharacters(searchTerm, pageNumber),
  });

  const data = query.data;

  return {
    items: data?.items ?? [],
    totalPages: data?.page.totalPages ?? 1,
    pageNumber: data?.page.pageNumber ?? pageNumber,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
    refetch: query.refetch,
  };
}
