import { Ghost } from 'lucide-react';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta({
    title: 'Page not found – Y999 Game',
    description: 'The page you are looking for does not exist on Y999 Game.',
    path: '/404',
    noindex: true,
  });

  return (
    <section className="section not-found">
      <div className="container empty-state">
        <Ghost size={56} aria-hidden="true" />
        <h1>404 – Page not found</h1>
        <p>The page you are looking for doesn’t exist or has been moved.</p>
        <div className="hero__actions">
          <Button to="/">Go Home</Button>
          <Button to="/games" variant="outline">
            Explore Games
          </Button>
          <Button to="/guide" variant="outline">
            Read Guides
          </Button>
        </div>
      </div>
    </section>
  );
}
