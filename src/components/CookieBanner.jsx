import { useEffect } from 'react';

export default function CookieBanner({ isOpen, onAllow, onDecline, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-dialog-title"
      className="fixed bottom-4 left-4 z-50 w-[calc(100vw-2rem)] max-w-[350px] max-h-[65vh] overflow-y-auto rounded-xl border border-rule bg-card p-4 shadow-lg"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <h2
          id="cookie-dialog-title"
          className="font-display text-base font-semibold text-ink"
        >
          Cookies and embedded content
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close cookie preferences"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-rule text-slate hover:text-ink"
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <p className="mb-3.5 text-sm leading-relaxed text-slate">
        This site keeps small preferences on your device: your light or dark theme, saved
        case studies, and this choice. If you allow embeds, the Google Map on Contact loads
        too, and Google may set its own cookies. If you decline, the map stays off until
        you choose to load it.
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onAllow}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border-[1.5px] border-denim-brand px-3 py-2 text-sm font-medium text-denim transition-colors hover:bg-denim-brand/10"
        >
          Allow embeds
        </button>
        <button
          type="button"
          onClick={onDecline}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border-[1.5px] border-denim-brand px-3 py-2 text-sm font-medium text-denim transition-colors hover:bg-denim-brand/10"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
