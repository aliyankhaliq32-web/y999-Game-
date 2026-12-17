import { Link } from 'react-router-dom';
import { DOWNLOAD_URL } from '../data/site';

/** Internal path → router link; external URL → new tab. */
export default function DownloadLink({ className, label, children }) {
  if (DOWNLOAD_URL.startsWith('/')) {
    return (
      <Link to={DOWNLOAD_URL} className={className} aria-label={label} title={label}>
        {children}
      </Link>
    );
  }
  return (
    <a href={DOWNLOAD_URL} className={className} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
