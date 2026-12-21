import { Link } from 'react-router-dom';
import { DOWNLOAD_URL } from '../data/site';

/**
 * Link used by the Download / Login / Register buttons.
 * Internal path → router link; external URL → new tab.
 */
export default function DownloadLink({ href = DOWNLOAD_URL, className, label, children }) {
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={className} aria-label={label} title={label}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} aria-label={label} title={label} target="_blank" rel="sponsored nofollow noopener noreferrer">
      {children}
    </a>
  );
}
