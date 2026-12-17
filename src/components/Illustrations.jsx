import { img } from '../data/images';

/**
 * Large page illustration (hero, page headers).
 * Above-the-fold images load eagerly; others lazy-load.
 */
export function ArtImage({ name, alt, width, height, eager = false, className = '' }) {
  return (
    <img
      src={img(name)}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={eager ? 'high' : undefined}
      className={`art-image ${className}`}
    />
  );
}

/** Card thumbnail. Uses an image when provided, otherwise an icon on a pattern. */
export function Thumb({ icon: Icon, image, label, variant = 0 }) {
  if (image) {
    return (
      <div className="thumb thumb--image">
        <img src={img(image)} alt={label} loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <div className={`thumb thumb--v${variant % 3}`} role="img" aria-label={label}>
      <span className="thumb__ring" aria-hidden="true" />
      <Icon className="thumb__icon" aria-hidden="true" strokeWidth={1.6} />
    </div>
  );
}
