import { Link } from 'react-router-dom';

export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" aria-label="Y999 Game home" onClick={onClick}>
      <span className="logo__mark" aria-hidden="true">
        Y9
      </span>
      <span className="logo__text">
        Y<span className="text-green">999</span>
      </span>
    </Link>
  );
}
