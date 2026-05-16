import { useRef } from 'react';

const MAX_HISTORY = 5;

export function IngredientInput({ value, onChange, history, onHistorySelect }) {
  const textareaRef = useRef(null);

  function handleChipClick(entry) {
    onChange(entry);
    textareaRef.current?.focus();
  }

  return (
    <div className="w-full space-y-3">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="eggs, hot sauce, leftover rice, cheddar..."
        rows={4}
        aria-label="Ingredients you have right now"
        className="
          w-full resize-none rounded-xl px-4 py-3
          bg-surface border border-border
          text-text placeholder-muted font-sans text-base
          focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold
          transition-colors duration-150
          leading-relaxed
        "
      />

      {history.length > 0 && (
        <div className="flex flex-wrap gap-2" aria-label="Recent ingredient sets">
          {history.slice(0, MAX_HISTORY).map((entry, i) => (
            <button
              key={i}
              onClick={() => handleChipClick(entry)}
              title={entry}
              className="
                max-w-[180px] truncate
                px-3 py-1 rounded-full text-sm font-sans
                bg-surface-2 border border-border text-muted
                hover:border-gold hover:text-gold-soft
                transition-colors duration-150
                cursor-pointer
              "
            >
              {entry.length > 28 ? entry.slice(0, 28) + '…' : entry}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
