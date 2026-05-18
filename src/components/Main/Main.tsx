import CardList from '../CardList/CardList';
import Spinner from '../Spinner/Spinner';
import { type CharacterListItem } from '../../types';
import './Main.css';

interface MainProps {
  items: CharacterListItem[];
  loading: boolean;
  error: string | null;
  selectedUid: string | null;
  onSelectCharacter: (uid: string) => void;
  onCloseDetails?: () => void;
}

function Main({
  items,
  loading,
  error,
  selectedUid,
  onSelectCharacter,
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
          selectedUid={selectedUid}
          onSelect={onSelectCharacter}
        />
      )}
    </main>
  );
}

export default Main;
