/** @param {Record<string, unknown>} meal */
export function buildIngredients(meal) {
  const ingredients = [];

  // API en fazla 20 malzeme ve karşılık gelen ölçü alanı döndürür.
  for (let i = 1; i <= 20; i++) {
    const ingredientValue = meal[`strIngredient${i}`];
    const measureValue = meal[`strMeasure${i}`];
    const ingredient =
      typeof ingredientValue === 'string' ? ingredientValue.trim() : '';
    const measure = typeof measureValue === 'string' ? measureValue.trim() : '';

    if (ingredient) {
      ingredients.push(measure ? `${measure} – ${ingredient}` : ingredient);
    }
  }

  return ingredients;
}

/** @param {string} value */
function normalizeSearch(value) {
  // Türkçe klavyedeki I/İ/ı farkını da İngilizce tarif adlarıyla eşleştir.
  return value.trim().toLowerCase().replace(/ı/g, 'i').replace(/\u0307/g, '');
}

/**
 * @template {{strMeal: string}} T
 * @param {T[]} meals
 * @param {string} query
 * @returns {T[]}
 */
export function filterMeals(meals, query) {
  const search = normalizeSearch(query);
  if (!search) return meals;

  return meals.filter((meal) => normalizeSearch(meal.strMeal).includes(search));
}
