import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

/** @typedef {import('../hooks/useMeals').Meal} Meal */
/**
 * @typedef {{
 * savedMeals: Meal[], ready: boolean, busy: boolean,
 * loadingSaved: boolean, loadError: string,
 * retryLoad: () => void, toggleMeal: (meal: Meal) => Promise<void>
 * }} SavedMealsValue
 */
const KEY = '@japon-sofrasi/saved-meals';
const SavedMealsContext = createContext(/** @type {SavedMealsValue | null} */ (null));

/** @param {string | null} raw @returns {Meal[]} */
function parseMeals(raw) {
  const parsed = raw === null ? [] : JSON.parse(raw);
  if (!Array.isArray(parsed) || parsed.some((meal) =>
    !meal || typeof meal.idMeal !== 'string' || !meal.idMeal.trim() ||
    typeof meal.strMeal !== 'string' || typeof meal.strMealThumb !== 'string'
  )) {
    throw new Error('Geçersiz kayıt');
  }
  return parsed.filter((meal, index, list) =>
    list.findIndex((other) => other.idMeal === meal.idMeal) === index
  );
}

export function SavedMealsProvider({ children }) {
  const [savedMeals, setSavedMeals] = useState(/** @type {Meal[]} */ ([]));
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loadingSaved, setLoadingSaved] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [readCount, setReadCount] = useState(0);
  const currentMeals = useRef(/** @type {Meal[]} */ ([]));
  const canWrite = useRef(false);
  const locked = useRef(false);

  useEffect(() => {
    let active = true;
    canWrite.current = false;
    setReady(false);
    setLoadingSaved(true);
    setLoadError('');
    async function load() {
      try {
        const parsed = parseMeals(await AsyncStorage.getItem(KEY));
        if (active) {
          currentMeals.current = parsed;
          canWrite.current = true;
          setSavedMeals(parsed);
          setReady(true);
        }
      } catch {
        if (active) {
          setLoadError('Kaydedilenler okunamadı. Mevcut kayıtlar değiştirilmedi. Lütfen tekrar deneyin.');
        }
      } finally {
        if (active) setLoadingSaved(false);
      }
    }
    load();
    return () => {
      active = false;
      canWrite.current = false;
    };
  }, [readCount]);

  function retryLoad() {
    if (!loadingSaved && !locked.current) setReadCount((count) => count + 1);
  }

  /** @param {Meal} meal */
  async function toggleMeal(meal) {
    if (!canWrite.current || locked.current) return;
    locked.current = true;
    setBusy(true);
    const previous = currentMeals.current;
    const next = previous.some((item) => item.idMeal === meal.idMeal)
      ? previous.filter((item) => item.idMeal !== meal.idMeal)
      : [...previous, meal];
    try {
      await AsyncStorage.setItem(KEY, JSON.stringify(next));
      currentMeals.current = next;
      setSavedMeals(next);
    } catch {
      Alert.alert('Kaydedilemedi', 'Değişiklik uygulanmadı. Lütfen tekrar deneyin.');
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }

  return (
    <SavedMealsContext.Provider value={{
      savedMeals, ready, busy, loadingSaved, loadError, retryLoad, toggleMeal,
    }}>
      {children}
    </SavedMealsContext.Provider>
  );
}

export function useSavedMeals() {
  const value = useContext(SavedMealsContext);
  if (!value) throw new Error('SavedMealsProvider bulunamadı');
  return value;
}
