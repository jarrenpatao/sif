const OPTIONS = ['Any', 'Under 15 min', 'Under 30 min'];

export function EffortToggle({ value, onChange }) {
  return (
    <fieldset className="border-0 p-0 m-0">
      <legend className="text-muted text-sm font-sans mb-2">Effort</legend>
      <div
        role="group"
        className="inline-flex rounded-lg border border-border overflow-hidden"
        aria-label="Effort constraint"
      >
        {OPTIONS.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              aria-pressed={active}
              className={`
                px-4 py-2 text-sm font-sans font-medium
                border-r border-border last:border-r-0
                transition-colors duration-150
                ${active
                  ? 'bg-gold text-bg'
                  : 'bg-surface text-muted hover:text-text hover:bg-surface-2'
                }
              `}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
