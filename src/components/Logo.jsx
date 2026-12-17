import { Link } from 'react-router-dom';
import { img } from '../data/images';

export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" aria-label="Y999 Game home" onClick={onClick}>
      <img className="logo__mark" src={img('logo')} alt="" width="40" height="34" />
      <span className="logo__text">
        Y<span className="text-green">999</span>
      </span>
    </Link>
  );
}
