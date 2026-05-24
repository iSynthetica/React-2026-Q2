import CardList from '../CardList/CardList';
import Spinner from '../Spinner/Spinner';
import { type CharacterListItem } from '../../types';
import './Main.css';

interface MainProps {
  items: CharacterListItem[];
  loading: boolean;
  error: string | null;
  detailsId: string | null;
  onOpenDetails: (uid: string) => void;
  onCloseDetails?: () => void;
}

function Main({
  items,
  loading,
  error,
  detailsId,
  onOpenDetails,
  onCloseDetails,
}: MainProps) {
  return (
    <main
      className="main"
      onClick={(e) => {
        if (e.target === e.currentTarget && onCloseDetails) {
          onCloseDetails();
        }
      }}
    >
      {loading && <Spinner />}
      {!loading && error && <p className="main__error">{error}</p>}
      {!loading && !error && (
        <CardList
          items={items}
          detailsId={detailsId}
          onOpenDetails={onOpenDetails}
        />
      )}
    </main>
  );
}

export default Main;
