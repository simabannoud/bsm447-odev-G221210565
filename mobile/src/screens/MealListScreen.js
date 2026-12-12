import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useMeals } from '../hooks/useMeals';
import { filterMeals } from '../mealUtils';
import { COLORS, MealCard, RequestState, styles } from '../ui';

const API_URL =
  'https://www.themealdb.com/api/json/v1/1/filter.php?a=Japanese';

export default function MealListScreen({ navigation }) {
  const { meals, loading, error, retry } = useMeals(API_URL);
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(10);
  function changeQuery(value) {
    setQuery(value);
    setVisibleCount(10);
  }
  const filteredMeals = filterMeals(meals, query);

  return (
    <SafeAreaView style={styles.page} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          🍣 Japon Sofrası
        </Text>
        <Text style={styles.subtitle}>Japon mutfağını keşfet</Text>

        <View style={searchStyles.bar}>
          <TextInput
            value={query}
            onChangeText={changeQuery}
            placeholder="Tarif ara..."
            placeholderTextColor={COLORS.muted}
            accessibilityLabel="Tarif ara"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="off"
            returnKeyType="search"
            underlineColorAndroid="transparent"
            style={searchStyles.input}
          />
          {query.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Aramayı temizle"
              onPress={() => changeQuery('')}
              style={({ pressed }) => [
                searchStyles.clearButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={searchStyles.clearText}>Temizle</Text>
            </Pressable>
          ) : null}
        </View>
        {!loading && !error ? (
          <Text style={searchStyles.count} accessibilityLiveRegion="polite">
            {Math.min(visibleCount, filteredMeals.length)} / {filteredMeals.length} tarif
          </Text>
        ) : null}
      </View>

      {loading || error ? (
        <RequestState loading={loading} error={error} onRetry={retry} />
      ) : (
        <FlatList
          style={{ flex: 1 }}
          data={filteredMeals.slice(0, visibleCount)}
          keyExtractor={(item) => item.idMeal}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          renderItem={({ item }) => (
            <MealCard
              meal={item}
              onPress={() => navigation.navigate('Detay', { meal: item })}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.message}>
              {query.trim()
                ? 'Sonuç bulunamadı.'
                : 'Bu mutfak için tarif bulunamadı.'}
            </Text>
          }
          ListFooterComponent={
            <View>
              {visibleCount < filteredMeals.length ? (
                <Pressable accessibilityRole="button" style={styles.button}
                  onPress={() => setVisibleCount((count) => count + 10)}>
                  <Text style={styles.buttonText}>Daha fazla</Text>
                </Pressable>
              ) : null}
              <Text style={styles.source}>Kaynak: TheMealDB</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const searchStyles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    marginTop: 16,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.text,
  },
  clearButton: {
    minHeight: 48,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  clearText: { fontSize: 15, fontWeight: '600', color: COLORS.primary },
  count: { fontSize: 14, color: COLORS.muted, marginTop: 10 },
});
