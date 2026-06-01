import { useQuery } from '@tanstack/react-query';
import { fetchCharacterByUid } from '../../services/api';
import { type CharacterDetail } from '../../types';
import { queryKeys } from '../../utils/queryKeys';

interface UseCharacterQueryResult {
  character: CharacterDetail | null;
  isLoading: boolean;
  isFetching: boolean;
  error: Error | null;
  refetch: () => Promise<unknown>;
}

export function useCharacterQuery(uid: string | null): UseCharacterQueryResult {
  const trimmedUid = uid?.trim() ?? '';

  const query = useQuery({
    queryKey: queryKeys.character(trimmedUid),
    queryFn: () => fetchCharacterByUid(trimmedUid),
    enabled: trimmedUid.length > 0,
  });

  return {
    character: query.data ?? null,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
    refetch: query.refetch,
  };
}
