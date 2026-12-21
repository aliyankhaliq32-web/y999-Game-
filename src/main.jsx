import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// Global styles load first so component styles (header/footer) can build on them.
import './styles/global.css';
import './styles/pages.css';
import './styles/header.css';
import './styles/footer.css';
import './styles/responsive.css';
import App from './App';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Pages are prerendered without a query string, so a URL like /games?category=slot
// can differ from the saved HTML and is rendered fresh. Everything else hydrates.
if (root.hasChildNodes() && !window.location.search) hydrateRoot(root, app);
else createRoot(root).render(app);
