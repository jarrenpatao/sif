import { useState, useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useSifApi } from './hooks/useSifApi';
import { IngredientInput } from './components/IngredientInput';
import { EffortToggle } from './components/EffortToggle';
import { DietaryModal } from './components/DietaryModal';
import { MealCard } from './components/MealCard';
import { SavedMealsDrawer } from './components/SavedMealsDrawer';

const MAX_HISTORY = 5;

// Rune-like decorative separator — fits Norse aesthetic without being over-the-top.
function RuneSep() {
  return (
    <div className="flex items-center gap-3 my-6" aria-hidden="true">
      <div className="flex-1 h-px bg-border" />
      <span className="text-gold/40 text-xs tracking-widest">✦</span>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}

// Loading indicator — pulsing rune text, Norse aesthetic, no spinner.
function LoadingState() {
  return (
    <div className="text-center py-12 space-y-3" aria-live="polite" aria-busy="true">
      <p className="font-serif text-2xl text-gold animate-breathe">
        Sif is thinking…
      </p>
      <p className="text-muted text-sm font-sans">
        Checking what you can make right now
      </p>
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div
      className="rounded-2xl border border-terracotta/40 bg-surface p-6 text-center space-y-4"
      role="alert"
    >
      <p className="font-serif text-lg text-text">Something went wrong</p>
      <p className="text-muted text-sm font-sans">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="
          px-5 py-2 rounded-xl text-sm font-sans font-medium
          border border-border text-muted
          hover:border-gold hover:text-gold
          transition-colors duration-150
        "
      >
        Try again
      </button>
    </div>
  );
}

export default function App() {
  const [ingredients, setIngredients] = useState('');
  const [effort, setEffort] = useState('Any');
  const [showDietaryModal, setShowDietaryModal] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);

  // Persistent state
  const [dietary, setDietary] = useLocalStorage('sif_dietary', 'None');
  const [history, setHistory] = useLocalStorage('sif_history', []);
  const [savedMeals, setSavedMeals] = useLocalStorage('sif_saved', []);

  const { meals, loading, error, suggest, reset } = useSifApi();

  // Push the current ingredient string to history (deduplicated, newest first).
  function pushHistory(value) {
    const trimmed = value.trim();
    if (!trimmed) return;
    setHistory((prev) => {
      const deduped = [trimmed, ...prev.filter((h) => h !== trimmed)];
      return deduped.slice(0, MAX_HISTORY);
    });
  }

  const handleSubmit = useCallback(
    async (e) => {
      if (e) e.preventDefault();
      const trimmed = ingredients.trim();
      if (!trimmed) return;
      pushHistory(trimmed);
      await suggest({ ingredients: trimmed, dietary, effort });
    },
    [ingredients, dietary, effort, suggest]
  );

  // "Make this now" from a saved meal — re-submits current ingredients with the meal name as context.
  const handleMakeNow = useCallback(
    async (mealName) => {
      setShowDrawer(false);
      const trimmed = ingredients.trim();
      if (!trimmed) return;
      await suggest({ ingredients: trimmed, dietary, effort, makeNow: mealName });
    },
    [ingredients, dietary, effort, suggest]
  );

  function handleSave(meal) {
    setSavedMeals((prev) => {
      // Avoid exact duplicate saves (same name).
      const alreadySaved = prev.some((e) => e.meal.name === meal.name);
      if (alreadySaved) return prev;
      return [{ meal, savedAt: new Date().toISOString() }, ...prev];
    });
  }

  function handleRemoveSaved(savedAt) {
    setSavedMeals((prev) => prev.filter((e) => e.savedAt !== savedAt));
  }

  function isMealSaved(mealName) {
    return savedMeals.some((e) => e.meal.name === mealName);
  }

  const dietaryLabel = dietary && dietary !== 'None' ? dietary : null;

  return (
    <div className="min-h-dvh bg-bg text-text font-sans">
      {/* ─── Header ─────────────────────────────────────────── */}
      <header className="max-w-lg mx-auto px-5 pt-12 pb-2">
        <div className="flex items-start justify-between">
          {/* Wordmark */}
          <div>
            <h1 className="font-serif text-6xl text-gold leading-none tracking-tight">
              Sif
            </h1>
            <p className="text-muted text-sm font-sans mt-1 tracking-wide">
              What can you make right now?
            </p>
          </div>

          {/* Dietary badge + saved drawer trigger */}
          <div className="flex items-center gap-2 mt-2">
            <button
              type="button"
              onClick={() => setShowDietaryModal(true)}
              aria-label={`Dietary preference: ${dietary}. Click to change.`}
              className="
                px-3 py-1.5 rounded-full text-xs font-sans font-medium
                border border-border text-muted
                hover:border-gold hover:text-gold
                transition-colors duration-150
              "
            >
              {dietaryLabel ? dietaryLabel : 'Diet'}
            </button>

            <button
              type="button"
              onClick={() => setShowDrawer(true)}
              aria-label={`Saved meals (${savedMeals.length})`}
              className="
                relative px-3 py-1.5 rounded-full text-xs font-sans font-medium
                border border-border text-muted
                hover:border-gold hover:text-gold
                transition-colors duration-150
              "
            >
              Saved
              {savedMeals.length > 0 && (
                <span
                  className="
                    absolute -top-1 -right-1 w-4 h-4 rounded-full
                    bg-gold text-bg text-[10px] font-medium
                    flex items-center justify-center
                  "
                  aria-hidden="true"
                >
                  {savedMeals.length > 9 ? '9+' : savedMeals.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ─── Main form ──────────────────────────────────────── */}
      <main className="max-w-lg mx-auto px-5 pb-16">
        <RuneSep />

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <IngredientInput
            value={ingredients}
            onChange={setIngredients}
            history={history}
            onHistorySelect={setIngredients}
          />

          <div className="flex items-end justify-between gap-4 flex-wrap">
            <EffortToggle value={effort} onChange={setEffort} />

            <button
              type="submit"
              disabled={loading || !ingredients.trim()}
              className="
                px-6 py-2.5 rounded-xl text-sm font-sans font-semibold
                bg-gold text-bg
                hover:bg-gold-soft
                disabled:opacity-40 disabled:cursor-not-allowed
                transition-colors duration-150
              "
            >
              {loading ? 'Asking Sif…' : 'Ask Sif'}
            </button>
          </div>
        </form>

        {/* ─── Results area ─────────────────────────────────── */}
        {(loading || error || meals) && <RuneSep />}

        {loading && <LoadingState />}

        {error && (
          <ErrorState
            message={error}
            onRetry={() => {
              reset();
              handleSubmit(null);
            }}
          />
        )}

        {meals && !loading && (
          <section aria-label="Meal suggestions">
            <div className="space-y-4">
              {meals.map((meal, i) => (
                <MealCard
                  key={meal.name + i}
                  meal={meal}
                  index={i}
                  isSaved={isMealSaved(meal.name)}
                  onSave={() => handleSave(meal)}
                  onMakeNow={() => handleMakeNow(meal.name)}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* ─── Modals / drawers ───────────────────────────────── */}
      {showDietaryModal && (
        <DietaryModal
          value={dietary}
          onChange={setDietary}
          onClose={() => setShowDietaryModal(false)}
        />
      )}

      {showDrawer && (
        <SavedMealsDrawer
          meals={savedMeals}
          onClose={() => setShowDrawer(false)}
          onMakeNow={handleMakeNow}
          onRemove={handleRemoveSaved}
        />
      )}
    </div>
  );
}
