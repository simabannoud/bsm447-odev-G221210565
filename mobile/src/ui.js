import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export const COLORS = {
  primary: '#A32724',
  background: '#FFF8F2',
  white: '#FFFFFF',
  text: '#342721',
  muted: '#63534B',
  border: '#EADDD3',
};

export function RequestState({ loading, error, onRetry, loadingMessage = 'Tarifler yükleniyor...' }) {
  return (
    <View style={styles.center}>
      {loading ? (
        <ActivityIndicator size="large" color={COLORS.primary} />
      ) : null}
      <Text style={styles.message} accessibilityLiveRegion="polite">
        {loading ? loadingMessage : error}
      </Text>
      {!loading && error && onRetry ? (
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>Tekrar dene</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function MealCard({ meal, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${meal.strMeal}, tarifi görüntüle`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image
        source={{ uri: meal.strMealThumb }}
        style={styles.thumbnail}
        resizeMode="cover"
      />
      <View style={styles.cardContent}>
        <Text style={styles.mealName}>{meal.strMeal}</Text>
        <Text style={styles.cardHint}>Tarifi görüntüle ›</Text>
      </View>
    </Pressable>
  );
}

export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 },
  title: { fontSize: 30, fontWeight: 'bold', color: COLORS.primary },
  subtitle: { fontSize: 17, color: COLORS.muted, marginTop: 6 },
  list: { flexGrow: 1, paddingHorizontal: 20, paddingBottom: 24 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
  },
  thumbnail: {
    width: 96,
    height: 96,
    borderRadius: 12,
    backgroundColor: COLORS.border,
  },
  cardContent: { flex: 1, marginLeft: 16 },
  mealName: { fontSize: 19, fontWeight: '600', color: COLORS.text },
  cardHint: { color: COLORS.primary, fontSize: 14, marginTop: 10 },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  message: {
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 16,
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 14,
    marginTop: 20,
  },
  buttonText: { color: COLORS.white, fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.75 },
  disabled: { opacity: 0.5 },
  source: { color: COLORS.muted, textAlign: 'center', paddingVertical: 12 },
  emptyIcon: { fontSize: 56 },
});
