import { useEffect, useState } from 'react';
import { Share } from 'lucide-react';

/**
 * Floating share button (bottom-right).
 * Uses the phone's native share sheet when available, otherwise copies the page link.
 */
export default function ShareFab({ title, text = 'Check out this guide to Y999 Game' }) {
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: title || document.title, text, url });
      } catch {
        /* user closed the share sheet */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setToast('Link copied');
    } catch {
      setToast('Could not copy the link');
    }
  };

  return (
    <>
      <button type="button" className="share-fab" onClick={share} aria-label="Share this page" title="Share this page">
        <Share size={26} strokeWidth={2.4} aria-hidden="true" />
      </button>
      <p className="share-fab__toast" role="status" aria-live="polite" data-show={toast ? 'true' : 'false'}>
        {toast}
      </p>
    </>
  );
}
