import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@japon-sofrasi/saved-meals';
const SavedMealsContext = createContext(null);

export function SavedMealsProvider({ children }) {
  const [savedMeals, setSavedMeals] = useState([]);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const locked = useRef(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        const parsed = raw === null ? [] : JSON.parse(raw);
        if (!Array.isArray(parsed) || parsed.some((m) => !m || typeof m.idMeal !== 'string' || typeof m.strMeal !== 'string' || typeof m.strMealThumb !== 'string')) {
          throw new Error('Geçersiz kayıt');
        }
        if (active) {
          setSavedMeals(parsed.filter((m, i, list) => list.findIndex((other) => other.idMeal === m.idMeal) === i));
          setReady(true);
        }
      } catch {
        if (active) Alert.alert('Kayıtlar okunamadı', 'Veriler korunuyor. Lütfen uygulamayı yeniden açın.');
      }
    }
    load();
    return () => { active = false; };
  }, []);

  async function toggleMeal(meal) {
    if (!ready || locked.current) return;
    locked.current = true;
    setBusy(true);
    const next = savedMeals.some((item) => item.idMeal === meal.idMeal)
      ? savedMeals.filter((item) => item.idMeal !== meal.idMeal)
      : [...savedMeals, meal];
    try {
      await AsyncStorage.setItem(KEY, JSON.stringify(next));
      setSavedMeals(next);
    } catch {
      Alert.alert('Kaydedilemedi', 'Değişiklik uygulanmadı. Lütfen tekrar deneyin.');
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }

  return <SavedMealsContext.Provider value={{ savedMeals, ready, busy, toggleMeal }}>{children}</SavedMealsContext.Provider>;
}

export function useSavedMeals() {
  const value = useContext(SavedMealsContext);
  if (!value) throw new Error('SavedMealsProvider bulunamadı');
  return value;
}
