import { type CardProps } from '../../types';
import './Card.css';

function Card({ name, uid, description }: CardProps) {
  return (
    <li className="card">
      <span className="card__name">{name}</span>
      <div className="card__description">
        <div className="card__description-line">UID: {uid}</div>
        <div className="card__description-line">{description}</div>
      </div>
    </li>
  );
}

export default Card;
