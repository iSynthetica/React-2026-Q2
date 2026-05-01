import { Component } from 'react';
import { type CardProps } from '../../types';
import './Card.css';

class Card extends Component<CardProps> {
  render() {
    const { name, description } = this.props;

    return (
      <li className="card">
        <span className="card__name">{name}</span>
        <span className="card__description">{description}</span>
      </li>
    );
  }
}

export default Card;
