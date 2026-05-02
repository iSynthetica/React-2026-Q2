import { Component } from 'react';
import { type CardListProps } from '../../types';
import Card from '../Card/Card';
import './CardList.css';

function pokemonIdFromUrl(url: string): number | null {
  const match = url.match(/\/(\d+)\/?$/);
  if (!match) return null;
  const n = Number(match[1]);
  return Number.isFinite(n) ? n : null;
}

class CardList extends Component<CardListProps> {
  render() {
    const { items } = this.props;

    if (items.length === 0) {
      return <p className="card-list__empty">No results found</p>;
    }

    return (
      <ul className="card-list">
        {items.map((item) => (
          <Card
            key={item.name}
            name={item.name}
            id={pokemonIdFromUrl(item.url)}
            url={item.url}
          />
        ))}
      </ul>
    );
  }
}

export default CardList;
