import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchCharacterByUid } from '../../services/api';
import { type CharacterDetail } from '../../types';
import Spinner from '../../components/Spinner/Spinner';
import {
  clearDetailsInSearchParams,
  getDetailsIdFromSearchParams,
} from '../../utils/searchParams';
import './CharacterDetails.css';

function CharacterDetails() {
  const [searchParams, setSearchParams] = useSearchParams();
  const detailsId = getDetailsIdFromSearchParams(searchParams);

  const [character, setCharacter] = useState<CharacterDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClose = (): void => {
    setSearchParams((prev) => clearDetailsInSearchParams(prev), {
      replace: true,
    });
  };

  useEffect(() => {
    if (!detailsId) {
      return;
    }

    let cancelled = false;

    const load = async (): Promise<void> => {
      setLoading(true);
      setError(null);
      setCharacter(null);

      try {
        const data = await fetchCharacterByUid(detailsId);
        if (cancelled) return;
        setCharacter(data);
        setLoading(false);
      } catch (err) {
        if (cancelled) return;
        const message =
          err instanceof Error ? err.message : 'Failed to load character';
        setError(message);
        setLoading(false);
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [detailsId]);

  if (!detailsId) {
    return null;
  }

  return (
    <aside className="character-details" aria-label="Character details">
      <header className="character-details__header">
        <h2 className="character-details__title">Details</h2>
        <button
          type="button"
          className="character-details__close"
          onClick={handleClose}
          aria-label="Close details"
        >
          Close
        </button>
      </header>

      {loading && <Spinner />}

      {!loading && error && (
        <div className="character-details__body">
          <p className="character-details__error">{error}</p>
          <button
            type="button"
            className="character-details__close"
            onClick={handleClose}
          >
            Close
          </button>
        </div>
      )}

      {!loading && !error && character && (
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