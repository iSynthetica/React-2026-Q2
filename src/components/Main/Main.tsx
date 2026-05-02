import { Component } from 'react';
import CardList from '../CardList/CardList';
import Spinner from '../Spinner/Spinner';
import { type CharacterListItem } from '../../types';
import './Main.css';

interface MainProps {
  items: CharacterListItem[];
  loading: boolean;
  error: string | null;
}

class Main extends Component<MainProps> {
  render() {
    const { items, loading, error } = this.props;

    return (
      <main className="main">
        {loading && <Spinner />}
        {!loading && error && <p className="main__error">{error}</p>}
        {!loading && !error && <CardList items={items} />}
      </main>
    );
  }
}

export default Main;
