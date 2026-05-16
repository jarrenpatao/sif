import { useEffect, useRef } from 'react';

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function SavedMealsDrawer({ meals, onClose, onMakeNow, onRemove }) {
  const closeRef = useRef(null);

  // Focus close button on open; close on Escape.
  useEffect(() => {
    closeRef.current?.focus();
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 animate-fade-in"
        style={{ backgroundColor: 'rgba(26,23,20,0.55)', backdropFilter: 'blur(2px)' }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <aside
        role="complementary"
        aria-label="Saved meals"
        className="
          fixed right-0 top-0 bottom-0 z-50
          w-full max-w-sm
          bg-surface border-l border-border
          flex flex-col
          animate-slide-in
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-serif text-lg text-text">Saved meals</h2>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close saved meals"
            className="text-muted hover:text-text transition-colors text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {meals.length === 0 ? (
            <p className="text-muted text-sm font-sans mt-8 text-center">
              Nothing saved yet. Save a meal from the results.
            </p>
          ) : (
            meals.map((entry) => (
              <div
                key={entry.savedAt}
                className="rounded-xl border border-border bg-surface-2 p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-base text-text leading-snug flex-1">
                    {entry.meal.name}
                  </h3>
                  <span className="text-xs text-muted font-sans shrink-0 mt-0.5">
                    {formatDate(entry.savedAt)}
                  </span>
                </div>

                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onMakeNow(entry.meal.name)}
                    className="
                      flex-1 py-1.5 rounded-lg text-sm font-sans font-medium
                      bg-gold text-bg hover:bg-gold-soft
                      transition-colors duration-150
                    "
                  >
                    Make this now
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(entry.savedAt)}
                    className="
                      px-3 py-1.5 rounded-lg text-sm font-sans
                      border border-border text-muted hover:border-terracotta hover:text-terracotta
                      transition-colors duration-150
                    "
                    aria-label={`Remove ${entry.meal.name} from saved meals`}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
}
