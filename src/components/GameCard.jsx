import Button from './Button';
import { Thumb } from './Illustrations';
import { getCategory } from '../data/games';

export default function GameCard({ game, index = 0, onDetails }) {
  const category = getCategory(game.category);
  return (
    <article className="card game-card">
      <div className="game-card__media">
        <Thumb icon={category.icon} image={category.image} label={`${game.title} thumbnail`} variant={index} />
        <span className="badge badge--demo">Demo</span>
      </div>
      <div className="game-card__body">
        <span className="game-card__cat">{category.name}</span>
        <h3 className="card__title">{game.title}</h3>
        <p className="card__text">{game.description}</p>
        <Button variant="outline" size="sm" block onClick={() => onDetails(game)}>
          View Details
        </Button>
      </div>
    </article>
  );
}
