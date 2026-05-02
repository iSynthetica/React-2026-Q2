import { Component } from 'react';
import { type CardProps } from '../../types';
import './Card.css';

class Card extends Component<CardProps> {
  render() {
    const { name, id, url } = this.props;

    return (
      <li className="card">
        <span className="card__name">{name}</span>
        <div className="card__description">
          <div className="card__description-line">ID: {id ?? '—'}</div>
          <div className="card__description-line">URL: {url}</div>
        </div>
      </li>
    );
  }
}

export default Card;
