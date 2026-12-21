import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/** Visible trail matching the page's BreadcrumbList data. `items` excludes Home; the last one is the current page. */
export default function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link to="/">Home</Link>
        </li>
        {items.map((item, i) => (
          <li key={item.path}>
            <ChevronRight size={14} aria-hidden="true" />
            {i === items.length - 1 ? <span aria-current="page">{item.name}</span> : <Link to={item.path}>{item.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
