import { useCallback, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X, Info, SearchX, Check } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import GameCard from '../components/GameCard';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { Thumb, ArtImage } from '../components/Illustrations';
import usePageMeta from '../hooks/usePageMeta';
import { categories, games, getCategory } from '../data/games';

const COMPARE_GUIDE = { slug: 'exploring-game-categories', label: 'Compare all game categories' };
const CATEGORY_GUIDES = {
  slot: { slug: 'understanding-slot-games', label: 'How slot games work' },
  mini: { slug: 'mini-games-quick-guide', label: 'Mini games quick guide' },
  card: { slug: 'card-games-explained', label: 'Card games explained' },
  fishing: { slug: 'fishing-games-explained', label: 'Fishing games explained' },
};

const BREADCRUMBS = [{ name: 'All Games', path: '/games' }];

export default function Games() {
  usePageMeta({
    title: 'Y999 Games: Slot, Card, Fishing & Mini Categories',
    description:
      'Explore Y999 game categories: hot, slot, mini, card, fishing, arcade, adventure and puzzle games. Search, filter and see what each type is best for.',
    path: '/games',
    breadcrumbs: BREADCRUMBS,
  });

  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const activeCat = categories.some((c) => c.id === params.get('category')) ? params.get('category') : 'all';
  const [selected, setSelected] = useState(null);
  const closeDetails = useCallback(() => setSelected(null), []);

  const updateParams = (next) => {
    const merged = { q: query, category: activeCat, ...next };
    const clean = {};
    if (merged.q) clean.q = merged.q;
    if (merged.category && merged.category !== 'all') clean.category = merged.category;
    setParams(clean, { replace: true });
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const order = (g) => categories.findIndex((c) => c.id === g.category);
    return [...games].sort((a, b) => order(a) - order(b) || a.id - b.id).filter((g) => {
      const inCat = activeCat === 'all' || g.category === activeCat;
      if (!inCat) return false;
      if (!q) return true;
      const catName = getCategory(g.category).name.toLowerCase();
      return g.title.toLowerCase().includes(q) || catName.includes(q) || g.description.toLowerCase().includes(q);
    });
  }, [query, activeCat]);

  const selectedCat = selected ? getCategory(selected.category) : null;

  return (
    <>
      <PageHeader
        breadcrumbs={BREADCRUMBS}
        eyebrow="Y999 Gaming"
        title="All Y999 Games"
        subtitle="Discover Different Gaming Categories at Y999."
        art={
          <ArtImage
            name="games-banner"
            alt="Y999 game categories: slot reels, playing cards, fishing, roulette and puzzle pieces"
            width={462}
            height={486}
            eager
            className="page-hero__img"
          />
        }
      />

      <section className="section section--top-tight" aria-labelledby="games-list-title">
        <div className="container">
          <h2 id="games-list-title" className="sr-only">
            Game list
          </h2>

          <div className="toolbar">
            <div className="search-field">
              <Search size={18} aria-hidden="true" className="search-field__icon" />
              <label htmlFor="game-search" className="sr-only">
                Search games
              </label>
              <input
                id="game-search"
                type="search"
                placeholder="Search by game or category…"
                value={query}
                onChange={(e) => updateParams({ q: e.target.value })}
              />
              {query && (
                <button
                  type="button"
                  className="search-field__clear"
                  onClick={() => updateParams({ q: '' })}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="filters" role="group" aria-label="Filter by category">
              <button
                type="button"
                className={`chip ${activeCat === 'all' ? 'is-active' : ''}`}
                aria-pressed={activeCat === 'all'}
                onClick={() => updateParams({ category: 'all' })}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`chip ${activeCat === c.id ? 'is-active' : ''}`}
                  aria-pressed={activeCat === c.id}
                  onClick={() => updateParams({ category: c.id })}
                >
                  <c.icon size={15} aria-hidden="true" /> {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="notice notice--inline">
            <Info size={18} aria-hidden="true" />
            <p>
              All titles below are <strong>demo entries</strong> used to show the layout. They are not a list of
              officially available Y999 games.
            </p>
          </div>

          <p className="results-count" aria-live="polite">
            Showing {results.length} of {games.length} demo entries
          </p>

          {results.length > 0 ? (
            <div className="grid grid--games">
              {results.map((g, i) => (
                <GameCard key={g.id} game={g} index={i} onDetails={setSelected} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <SearchX size={40} aria-hidden="true" />
              <h3>No games found</h3>
              <p>Try a different search term or choose another category.</p>
              <Button variant="outline" onClick={() => setParams({}, { replace: true })}>
                Reset filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="explained-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">Learn more</span>
              <h2 id="explained-title" className="section__title">
                Y999 game categories explained
              </h2>
              <p className="section__subtitle">
                Not sure where to start? Here is what makes each category different and who it suits best.
              </p>
            </div>
          </div>
          <div className="explain-list">
            {categories.map((c) => (
              <article key={c.id} className="card explain-item" id={`about-${c.id}`}>
                <div className="explain-item__head">
                  <span className="icon-tile" aria-hidden="true">
                    <c.icon size={24} />
                  </span>
                  <h3 className="card__title">{c.name}</h3>
                </div>
                <p className="card__text">{c.longDescription}</p>
                <h4 className="explain-item__sub">Good for</h4>
                <ul className="mini-list">
                  {c.goodFor.map((g) => (
                    <li key={g}>
                      <Check size={16} aria-hidden="true" /> {g}
                    </li>
                  ))}
                </ul>
                <Link to={`/guide/${(CATEGORY_GUIDES[c.id] ?? COMPARE_GUIDE).slug}`} className="inline-link explain-item__guide">
                  {(CATEGORY_GUIDES[c.id] ?? COMPARE_GUIDE).label}
                </Link>
                <button
                  type="button"
                  className="text-link explain-item__link"
                  onClick={() => {
                    updateParams({ category: c.id, q: '' });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Show {c.name}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Modal open={Boolean(selected)} title={selected ? `${selected.title} (Demo)` : ''} onClose={closeDetails}>
        {selected && (
          <div className="game-details">
            <Thumb icon={selectedCat.icon} image={selectedCat.image} label={`${selected.title} thumbnail`} />
            <dl className="details-list">
              <div>
                <dt>Category</dt>
                <dd>{selectedCat.name}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Demo entry – not playable</dd>
              </div>
            </dl>
            <p>{selected.description}</p>
            <p className="muted">{selectedCat.description}</p>
            <div className="notice">
              <Info size={18} aria-hidden="true" />
              <p>This is placeholder content for demonstration. No real game is launched from this website.</p>
            </div>
            <Button block onClick={closeDetails}>
              Close
            </Button>
          </div>
        )}
      </Modal>
    </>
  );
}
