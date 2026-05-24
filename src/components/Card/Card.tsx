import { type KeyboardEvent, type MouseEvent } from 'react';
import { type CardProps } from '../../types';
import { useIsSelected, useSelectionStore } from '../../store/selectionStore';
import './Card.css';

function Card({
  name,
  uid,
  description,
  isActiveDetails = false,
  onOpenDetails,
}: CardProps) {
  const isChecked = useIsSelected(uid);
  const toggleSelected = useSelectionStore((state) => state.toggleSelected);

  const handleCheckboxChange = (): void => {
    toggleSelected({ uid, name, description });
  };

  const handleCheckboxClick = (e: MouseEvent<HTMLInputElement>): void => {
    e.stopPropagation();
  };

  const handleBodyClick = (): void => {
    onOpenDetails(uid);
  };

  const handleBodyKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenDetails(uid);
    }
  };

  const classNames = ['card'];
  if (isChecked) classNames.push('card--checked');
  if (isActiveDetails) classNames.push('card--active-details');

  return (
    <li className={classNames.join(' ')}>
      <input
        type="checkbox"
        className="card__checkbox"
        checked={isChecked}
        onChange={handleCheckboxChange}
        onClick={handleCheckboxClick}
        aria-label={`Select ${name}`}
      />
      <div
        className="card__body"
        role="button"
        tabIndex={0}
        onClick={handleBodyClick}
        onKeyDown={handleBodyKeyDown}
      >
        <span className="card__name">{name}</span>
        <div className="card__description">
          <div className="card__description-line">UID: {uid}</div>
          <div className="card__description-line">{description}</div>
        </div>
      </div>
    </li>
  );
}

export default Card;