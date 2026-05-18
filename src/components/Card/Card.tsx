import { type KeyboardEvent } from 'react';
import { type CardProps } from '../../types';
import './Card.css';

function Card({
  name,
  uid,
  description,
  isSelected = false,
  onSelect,
}: CardProps) {
  const handleActivate = (): void => {
    onSelect(uid);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLLIElement>): void => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleActivate();
    }
  };

  return (
    <li
      className={`card ${isSelected ? 'card--selected' : ''}`}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onClick={(e) => {
        e.stopPropagation();
        handleActivate();
      }}
      onKeyDown={handleKeyDown}
    >
      <span className="card__name">{name}</span>
      <div className="card__description">
        <div className="card__description-line">UID: {uid}</div>
        <div className="card__description-line">{description}</div>
      </div>
    </li>
  );
}

export default Card;
