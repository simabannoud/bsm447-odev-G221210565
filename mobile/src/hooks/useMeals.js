import { useEffect, useState } from 'react';

/**
 * @typedef {{
 *   idMeal: string,
 *   strMeal: string,
 *   strMealThumb: string,
 *   strCategory?: string | null,
 *   strArea?: string | null,
 *   strInstructions?: string | null,
 *   strYoutube?: string | null,
 *   [key: string]: unknown
 * }} Meal
 */

/** @param {string | null} url */
export function useMeals(url) {
  const [meals, setMeals] = useState(/** @type {Meal[]} */ ([]));
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!url) {
      setMeals([]);
      setLoading(false);
      setError('');
      return;
    }

    const requestUrl = url;
    const controller = new AbortController();
    let active = true;
    let timedOut = false;
    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 15000);

    async function loadMeals() {
      setLoading(true);
      setError('');
      setMeals([]);

      try {
        const response = await fetch(requestUrl, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();
        if (!data || !Object.hasOwn(data, 'meals')) {
          throw new Error('Tarif verisi bulunamadı.');
        }

        const result = data.meals ?? [];
        if (
          !Array.isArray(result) ||
          result.some(
            (meal) =>
              !meal ||
              typeof meal.idMeal !== 'string' ||
              typeof meal.strMeal !== 'string' ||
              typeof meal.strMealThumb !== 'string'
          )
        ) {
          throw new Error('Tarif verisi beklenen biçimde değil.');
        }

        if (active) setMeals(result);
      } catch {
        if (active) {
          setError(
            timedOut
              ? 'İstek zaman aşımına uğradı. Lütfen tekrar deneyin.'
              : 'Tarifler yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.'
          );
        }
      } finally {
        clearTimeout(timeoutId);
        if (active) setLoading(false);
      }
    }

    loadMeals();
    return () => {
      active = false;
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [url, retryCount]);

  return {
    meals,
    loading,
    error,
    retry: () => setRetryCount((count) => count + 1),
  };
}
