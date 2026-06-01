import { useSearchParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { useCharacterQuery } from '../../hooks/queries/useCharacterQuery';
import Spinner from '../../components/Spinner/Spinner';
import {
  clearDetailsInSearchParams,
  getDetailsIdFromSearchParams,
} from '../../utils/searchParams';
import { queryKeys } from '../../utils/queryKeys';
import './CharacterDetails.css';

function CharacterDetails() {
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const detailsId = getDetailsIdFromSearchParams(searchParams);

  const { character, isLoading, isFetching, error } =
    useCharacterQuery(detailsId);

  const loading = isLoading || isFetching;
  const errorMessage = error?.message ?? null;

  const handleClose = (): void => {
    setSearchParams((prev) => clearDetailsInSearchParams(prev), {
      replace: true,
    });
  };

  const handleRefresh = (): void => {
    if (!detailsId) return;

    void queryClient.invalidateQueries({
      queryKey: queryKeys.character(detailsId),
    });
  };

  if (!detailsId) {
    return null;
  }

  return (
    <aside className="character-details" aria-label="Character details">
      <header className="character-details__header">
        <h2 className="character-details__title">Details</h2>
        <div className="character-details__actions">
          <button
            type="button"
            className="character-details__refresh"
            onClick={handleRefresh}
            aria-label="Refresh details"
          >
            Refresh
          </button>
          <button
            type="button"
            className="character-details__close"
            onClick={handleClose}
            aria-label="Close details"
          >
            Close
          </button>
        </div>
      </header>

      {loading && <Spinner />}

      {!loading && errorMessage && (
        <div className="character-details__body">
          <p className="character-details__error">{errorMessage}</p>
          <button
            type="button"
            className="character-details__close"
            onClick={handleClose}
          >
            Close
          </button>
        </div>
      )}

      {!loading && !errorMessage && character && (
        <div className="character-details__body">
          <h3 className="character-details__name">{character.name}</h3>
          <p className="character-details__uid">UID: {character.uid}</p>
          <p className="character-details__description">
            {character.description}
          </p>
          <ul className="character-details__meta">
            <li>Performers: {character.performerCount}</li>
            <li>Episodes: {character.episodeCount}</li>
            {character.occupationNames.length > 0 && (
              <li>Occupations: {character.occupationNames.join(', ')}</li>
            )}
          </ul>
        </div>
      )}
    </aside>
  );
}

export default CharacterDetails;
