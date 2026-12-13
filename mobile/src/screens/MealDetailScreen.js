import { useSavedMeals } from '../storage/SavedMealsContext';
import { ActivityIndicator, Alert, Image, Linking, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useMeals } from '../hooks/useMeals';
import { buildIngredients } from '../mealUtils';
import { COLORS, RequestState, styles } from '../ui';

export default function MealDetailScreen({ route }) {
  const { savedMeals, ready, busy, loadingSaved, loadError, retryLoad, toggleMeal } = useSavedMeals();
  // Seçili kayıt global değişken yerine navigasyon parametresinden gelir.
  const selectedMeal = route.params?.meal;
  const id = selectedMeal?.idMeal;
  const url =
    typeof id === 'string' && id
      ? `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(id)}`
      : null;
  const { meals, loading, error, retry } = useMeals(url);
  const meal = meals[0];
  const missingMessage = !url
    ? 'Tarif bilgisi bulunamadı. Listeye dönüp bir tarif seçin.'
    : !meal || meal.idMeal !== id
      ? 'Bu tarif bulunamadı. Lütfen tekrar deneyin.'
      : '';

  if (loading || error || missingMessage) {
    return (
      <SafeAreaView style={styles.page} edges={['left', 'right', 'bottom']}>
        <RequestState
          loading={loading}
          error={error || missingMessage}
          onRetry={url ? retry : undefined}
        />
      </SafeAreaView>
    );
  }

  const ingredients = buildIngredients(meal);
  const videoUrl = typeof meal.strYoutube === 'string' ? meal.strYoutube.trim() : '';

  async function openVideo() {
    try {
      if (!/^https?:\/\//i.test(videoUrl)) {
        throw new Error('Geçersiz video bağlantısı.');
      }
      await Linking.openURL(videoUrl);
    } catch {
      Alert.alert('Video açılamadı', 'Lütfen internet bağlantınızı kontrol edip tekrar deneyin.');
    }
  }

  return (
    <SafeAreaView style={styles.page} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={detailStyles.content}>
        <Image
          source={{ uri: meal.strMealThumb }}
          style={detailStyles.image}
          resizeMode="cover"
          accessibilityLabel={meal.strMeal}
        />
        <Text style={detailStyles.title} accessibilityRole="header">
          {meal.strMeal}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !ready || busy, busy }}
          disabled={!ready || busy}
          onPress={() => toggleMeal(meal)}
          style={({ pressed }) => [styles.button, (!ready || busy) && styles.disabled, pressed && styles.pressed]}
        >
          {busy ? <ActivityIndicator color={COLORS.white} /> : null}
          <Text style={styles.buttonText}>
            {loadingSaved ? 'Kaydedilenler yükleniyor...' : !ready ? 'Kaydetme kullanılamıyor' : busy ? 'Kaydediliyor...' : savedMeals.some((item) => item.idMeal === meal.idMeal) ? 'Kaydedilenlerden kaldır' : 'Kaydet'}
          </Text>
        </Pressable>
        {loadError ? (
          <>
            <Text style={styles.message} accessibilityLiveRegion="polite">{loadError}</Text>
            <Pressable accessibilityRole="button" onPress={retryLoad} style={styles.button}>
              <Text style={styles.buttonText}>Kayıtları tekrar yükle</Text>
            </Pressable>
          </>
        ) : null}
        <Text style={detailStyles.meta}>
          Kategori: {meal.strCategory || 'Belirtilmemiş'}
        </Text>
        <Text style={detailStyles.meta}>
          Mutfak: {meal.strArea || 'Belirtilmemiş'}
        </Text>

        <Text style={detailStyles.section} accessibilityRole="header">Malzemeler</Text>
        {ingredients.length ? (
          ingredients.map((ingredient, index) => (
            <Text key={`${index}-${ingredient}`} style={detailStyles.body}>
              • {ingredient}
            </Text>
          ))
        ) : (
          <Text style={detailStyles.body}>Malzeme bilgisi bulunamadı.</Text>
        )}

        <Text style={detailStyles.section} accessibilityRole="header">Hazırlanışı</Text>
        <Text style={detailStyles.body} selectable>
          {meal.strInstructions?.trim() || 'Hazırlanış bilgisi bulunamadı.'}
        </Text>

        {videoUrl ? (
          <Pressable
            accessibilityRole="button"
            onPress={openVideo}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          >
            <Text style={styles.buttonText}>Videoyu aç</Text>
          </Pressable>
        ) : null}
        <Text style={styles.source}>Kaynak: TheMealDB</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const detailStyles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 32 },
  image: { width: '100%', height: 230, borderRadius: 18, backgroundColor: COLORS.border },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.primary, marginTop: 20, marginBottom: 12 },
  meta: { fontSize: 16, lineHeight: 25, color: COLORS.muted },
  section: { fontSize: 22, fontWeight: '600', color: COLORS.text, marginTop: 24, marginBottom: 12 },
  body: { fontSize: 16, lineHeight: 26, color: COLORS.text, marginBottom: 6 },
});
