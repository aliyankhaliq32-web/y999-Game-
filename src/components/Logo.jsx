import { Link } from 'react-router-dom';
import { img } from '../data/images';

/** Y999 wordmark logo. `size="lg"` is used in the footer. */
export default function Logo({ onClick, size = 'md' }) {
  return (
    <Link to="/" className={`logo logo--${size}`} aria-label="Y999 Game home" onClick={onClick}>
      <img className="logo__img" src={img('logo-wordmark')} alt="Y999 Game" width="414" height="160" />
    </Link>
  );
}
