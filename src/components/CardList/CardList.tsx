import { type CardListProps } from '../../types';
import Card from '../Card/Card';
import './CardList.css';

function CardList({ items }: CardListProps) {
  if (items.length === 0) {
    return <p className="card-list__empty">No results found</p>;
  }

  return (
    <ul className="card-list">
      {items.map((item) => (
        <Card
          key={item.uid}
          name={item.name}
          uid={item.uid}
          description={item.description}
        />
      ))}
    </ul>
  );
}

export default CardList;
