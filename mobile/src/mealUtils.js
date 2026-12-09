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
