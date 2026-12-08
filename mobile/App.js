import { useEffect, useState } from 'react';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const API_URL =
  'https://www.themealdb.com/api/json/v1/1/filter.php?a=Japanese';

export default function App() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    let timedOut = false;

    // Uzun süren isteklerde yükleniyor göstergesini açık bırakma.
    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 15000);

    async function loadMeals() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        if (!data || !Object.hasOwn(data, 'meals')) {
          throw new Error('Beklenen veri alanı bulunamadı.');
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

        if (active) {
          setMeals(result);
        }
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
        if (active) {
          setLoading(false);
        }
      }
    }

    loadMeals();

    // Ekran kapanırsa isteği iptal et ve eski sonucu kullanma.
    return () => {
      active = false;
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [retryCount]);

  return (
    <View style={styles.container}>
      <ExpoStatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          🍣 Japon Sofrası
        </Text>
        <Text style={styles.subtitle}>Japon mutfağını keşfet</Text>
      </View>

      {loading ? (
        <View style={styles.messageBox}>
          <ActivityIndicator size="large" color="#A32724" />
          <Text style={styles.message}>Tarifler yükleniyor...</Text>
        </View>
      ) : error ? (
        <View style={styles.messageBox}>
          <Text style={styles.message} accessibilityLiveRegion="polite">
            {error}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => setRetryCount((count) => count + 1)}
            style={({ pressed }) => [
              styles.retryButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.retryText}>Tekrar dene</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={meals}
          keyExtractor={(item) => item.idMeal}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: item.strMealThumb }}
                style={styles.image}
                resizeMode="cover"
                accessibilityLabel={item.strMeal}
              />
              <View style={styles.cardContent}>
                <Text style={styles.mealName}>{item.strMeal}</Text>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.message}>Bu mutfak için tarif bulunamadı.</Text>
          }
          ListFooterComponent={
            <Text style={styles.source}>Kaynak: TheMealDB</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F2',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 16 : 64,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#A32724',
  },
  subtitle: {
    fontSize: 17,
    color: '#63534B',
    marginTop: 6,
  },
  list: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 36,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#EADDD3',
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
  },
  image: {
    width: 96,
    height: 96,
    borderRadius: 12,
    backgroundColor: '#EADDD3',
  },
  cardContent: {
    flex: 1,
    marginLeft: 16,
  },
  mealName: {
    fontSize: 19,
    fontWeight: '600',
    color: '#342721',
  },
  messageBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  message: {
    fontSize: 16,
    lineHeight: 24,
    color: '#63534B',
    textAlign: 'center',
    marginTop: 16,
  },
  retryButton: {
    backgroundColor: '#A32724',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 14,
    marginTop: 20,
  },
  pressed: {
    opacity: 0.75,
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  source: {
    color: '#63534B',
    textAlign: 'center',
    paddingVertical: 12,
    fontSize: 13,
  },
});
