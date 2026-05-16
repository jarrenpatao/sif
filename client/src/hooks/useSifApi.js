import { useState, useCallback } from 'react';

export function useSifApi() {
  const [meals, setMeals] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const suggest = useCallback(async ({ ingredients, dietary, effort, makeNow }) => {
    setLoading(true);
    setError(null);
    setMeals(null);

    try {
      const res = await fetch('/api/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients, dietary, effort, makeNow }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setMeals(data.meals);
    } catch (err) {
      setError(err.message || 'Sif could not answer right now. Try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setMeals(null);
    setError(null);
    setLoading(false);
  }, []);

  return { meals, loading, error, suggest, reset };
}
