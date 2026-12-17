import { ArrowRight } from 'lucide-react';
import Button from './Button';
import { Thumb } from './Illustrations';

export default function CategoryCard({ category, index = 0 }) {
  return (
    <article className="card category-card">
      <Thumb icon={category.icon} image={category.image} label={`${category.name} icon`} variant={index} />
      <div className="category-card__body">
        <h3 className="card__title">{category.name}</h3>
        <p className="card__text">{category.description}</p>
        <Button
          to={`/games?category=${category.id}`}
          variant="ghost"
          size="sm"
          aria-label={`Explore ${category.name}`}
        >
          Explore <ArrowRight size={16} aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}
