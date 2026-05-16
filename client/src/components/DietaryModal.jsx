import { useEffect, useRef } from 'react';

const OPTIONS = ['None', 'Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free', 'Halal'];

export function DietaryModal({ value, onChange, onClose }) {
  const dialogRef = useRef(null);

  // Trap focus inside the modal; close on Escape.
  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    el.focus();
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 animate-fade-in"
      style={{ backgroundColor: 'rgba(26,23,20,0.72)', backdropFilter: 'blur(4px)' }}
      onClick={handleBackdropClick}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dietary-modal-title"
        tabIndex={-1}
        className="
          w-full max-w-sm rounded-2xl border border-border
          bg-surface shadow-2xl p-6 space-y-5
          focus:outline-none
          animate-reveal
        "
      >
        <div className="flex items-center justify-between">
          <h2
            id="dietary-modal-title"
            className="font-serif text-xl text-text"
          >
            Dietary preference
          </h2>
          <button
            onClick={onClose}
            aria-label="Close dietary preferences"
            className="text-muted hover:text-text transition-colors text-2xl leading-none"
          >
            ×
          </button>
        </div>

        <p className="text-sm text-muted font-sans">
          Sif sends this with every request. Pick one.
        </p>

        <div className="grid grid-cols-2 gap-2">
          {OPTIONS.map((opt) => {
            const active = value === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => { onChange(opt); onClose(); }}
                aria-pressed={active}
                className={`
                  px-4 py-3 rounded-xl text-sm font-sans font-medium text-left
                  border transition-colors duration-150
                  ${active
                    ? 'border-gold bg-surface-2 text-gold'
                    : 'border-border bg-surface text-muted hover:border-gold/50 hover:text-text'
                  }
                `}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
