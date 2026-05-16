import { useState } from 'react';

function effortPillClass(minutes) {
  if (minutes <= 15) return 'pill-fast';
  if (minutes <= 30) return 'pill-medium';
  return 'pill-slow';
}

function effortLabel(minutes) {
  return `${minutes} min`;
}

export function MealCard({ meal, index, isSaved, onSave, onMakeNow }) {
  const [expanded, setExpanded] = useState(false);
  const pillClass = effortPillClass(meal.effort_minutes);

  return (
    <article
      className={`
        rounded-2xl border border-border bg-surface
        p-5 space-y-3 flex flex-col
        animate-reveal card-${index}
        hover:border-border/80
        transition-colors duration-200
      `}
      style={{
        /* Parchment feel: very faint warm inner glow */
        boxShadow: 'inset 0 1px 0 rgba(201,168,76,0.06)',
      }}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-lg text-text leading-snug flex-1">
          {meal.name}
        </h3>
        <span
          className={`shrink-0 px-2.5 py-0.5 rounded-full text-xs font-sans font-medium ${pillClass}`}
          aria-label={`Effort: ${effortLabel(meal.effort_minutes)}`}
        >
          {effortLabel(meal.effort_minutes)}
        </span>
      </div>

      {/* Description */}
      <p className="text-muted text-sm font-sans leading-relaxed">
        {meal.description}
      </p>

      {/* Steps expander */}
      <div>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="
            text-sm font-sans text-gold hover:text-gold-soft
            transition-colors duration-150
            flex items-center gap-1
          "
        >
          <span
            className="inline-block transition-transform duration-200"
            style={{ transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)' }}
            aria-hidden="true"
          >
            ▶
          </span>
          {expanded ? 'Hide steps' : 'Show steps'}
        </button>

        {expanded && (
          <ol className="mt-3 space-y-2 pl-1">
            {meal.steps.map((step, i) => (
              <li
                key={i}
                className="flex gap-3 text-sm font-sans text-text/80 leading-relaxed"
              >
                <span
                  className="shrink-0 w-5 h-5 rounded-full bg-surface-2 border border-border
                             flex items-center justify-center text-gold text-xs font-medium mt-0.5"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* Action row */}
      <div className="flex gap-2 pt-1 mt-auto">
        <button
          type="button"
          onClick={onSave}
          className={`
            flex-1 py-2 rounded-xl text-sm font-sans font-medium
            border transition-colors duration-150
            ${isSaved
              ? 'border-gold/40 text-gold/60 bg-surface cursor-default'
              : 'border-border text-muted hover:border-gold hover:text-gold bg-surface'
            }
          `}
          disabled={isSaved}
          aria-label={isSaved ? `${meal.name} already saved` : `Save ${meal.name}`}
        >
          {isSaved ? 'Saved ✓' : 'Save'}
        </button>

        <button
          type="button"
          onClick={onMakeNow}
          className="
            flex-1 py-2 rounded-xl text-sm font-sans font-medium
            bg-gold text-bg hover:bg-gold-soft
            transition-colors duration-150
          "
          aria-label={`Make ${meal.name} now`}
        >
          Make this now
        </button>
      </div>
    </article>
  );
}
