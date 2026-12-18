import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Facebook, PenLine, Search, Send, X, Youtube } from 'lucide-react';
import { AUTHOR } from '../data/site';
import { img } from '../data/images';

const ACHIEVEMENTS = [
  { icon: PenLine, label: 'Gaming Content Writer' },
  { icon: BookOpen, label: 'Game Guides & Reviews' },
  { icon: Search, label: 'Gaming Platform Research' },
];

// X has no brand icon in lucide, so it uses a small inline logo.
const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.36 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" />
  </svg>
);

const SOCIALS = [
  { key: 'youtube', label: 'YouTube', icon: Youtube },
  { key: 'facebook', label: 'Facebook', icon: Facebook },
  { key: 'x', label: 'X', icon: XIcon },
  { key: 'telegram', label: 'Telegram', icon: Send },
];

// Fired when a card opens, so any other open author card closes itself.
const OPEN_EVENT = 'author-card:open';

export default function AuthorBox({ author = AUTHOR }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const cardRef = useRef(null);
  const openBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const photo = img(author.photo);
  const socials = SOCIALS.filter((s) => author.socials[s.key]);

  const expand = () => {
    document.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: id }));
    setOpen(true);
  };

  const collapse = () => {
    // Only move focus if it would otherwise be lost inside the hidden panel.
    const hadFocus = cardRef.current?.contains(document.activeElement);
    setOpen(false);
    if (hadFocus) requestAnimationFrame(() => openBtnRef.current?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    if (!open) return undefined;
    closeBtnRef.current?.focus({ preventScroll: true });

    const onKey = (e) => e.key === 'Escape' && collapse();
    const onClick = (e) => !cardRef.current?.contains(e.target) && collapse();
    const onOtherOpen = (e) => e.detail !== id && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    document.addEventListener(OPEN_EVENT, onOtherOpen);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
      document.removeEventListener(OPEN_EVENT, onOtherOpen);
    };
  }, [open, id]);

  return (
    <section className="section section--tight author-section" aria-label="About the author">
      <div className="container">
        <article ref={cardRef} className="author-card" data-open={open}>
          <div className="author-card__fold author-card__fold--compact">
            <div className="author-card__clip">
              <div className="author-card__compact">
                <img className="author-card__avatar" src={photo} alt="" width="500" height="600" loading="lazy" decoding="async" />
                <div className="author-card__intro">
                  <p className="author-card__label">Written by</p>
                  <p className="author-card__name">{author.name}</p>
                  <p className="author-card__role">{author.role}</p>
                </div>
                <button
                  ref={openBtnRef}
                  type="button"
                  className="author-card__open"
                  onClick={expand}
                  aria-expanded={open}
                  aria-controls={`${id}-panel`}
                >
                  About Author <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div id={`${id}-panel`} className="author-card__fold author-card__fold--full">
            <div className="author-card__clip">
              <div className="author-card__full">
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="author-card__close"
                  onClick={collapse}
                  aria-label="Close author profile"
                >
                  <X size={20} aria-hidden="true" />
                </button>

                <img
                  className="author-card__photo"
                  src={photo}
                  alt={`${author.name}, ${author.role}`}
                  width="500"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />

                <div className="author-card__details">
                  <h2 className="author-card__heading">About the Author</h2>
                  <h3 className="author-card__fullname">{author.name}</h3>
                  <p className="author-card__designation">{author.designation}</p>
                  <p className="author-card__bio">{author.bio}</p>

                  <ul className="author-card__achievements">
                    {ACHIEVEMENTS.map(({ icon: Icon, label }) => (
                      <li key={label}>
                        <Icon size={20} aria-hidden="true" />
                        {label}
                      </li>
                    ))}
                  </ul>

                  {socials.length > 0 && (
                    <div className="author-card__follow">
                      <p>Follow {author.name.split(' ')[0]}</p>
                      <ul>
                        {socials.map(({ key, label, icon: Icon }) => (
                          <li key={key}>
                            <a href={author.socials[key]} target="_blank" rel="noopener noreferrer" aria-label={`${author.name} on ${label}`}>
                              <Icon width={18} height={18} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
