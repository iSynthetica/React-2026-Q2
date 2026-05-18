import { useSearchParams } from 'react-router-dom';
import { getDetailsIdFromSearchParams } from '../../utils/searchParams';

function CharacterDetails() {
  const [searchParams] = useSearchParams();
  const detailsId = getDetailsIdFromSearchParams(searchParams);

  if (!detailsId) {
    return null;
  }

  return (
    <aside
      className="character-details character-details--stub"
      aria-label="Character details"
    >
      <p>Details panel (Phase 5): {detailsId}</p>
    </aside>
  );
}

export default CharacterDetails;
