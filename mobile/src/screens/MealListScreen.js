import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useMeals } from '../hooks/useMeals';
import { MealCard, RequestState, styles } from '../ui';

const API_URL =
  'https://www.themealdb.com/api/json/v1/1/filter.php?a=Japanese';

export default function MealListScreen({ navigation }) {
  const { meals, loading, error, retry } = useMeals(API_URL);

  return (
    <SafeAreaView style={styles.page} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          🍣 Japon Sofrası
        </Text>
        <Text style={styles.subtitle}>Japon mutfağını keşfet</Text>
      </View>

      {loading || error ? (
        <RequestState loading={loading} error={error} onRetry={retry} />
      ) : (
        <FlatList
          style={{ flex: 1 }}
          data={meals}
          keyExtractor={(item) => item.idMeal}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <MealCard
              meal={item}
              onPress={() => navigation.navigate('Detay', { meal: item })}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.message}>Bu mutfak için tarif bulunamadı.</Text>
          }
          ListFooterComponent={
            <Text style={styles.source}>Kaynak: TheMealDB</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}
