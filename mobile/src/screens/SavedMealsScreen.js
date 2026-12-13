import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSavedMeals } from '../storage/SavedMealsContext';
import { MealCard, RequestState, styles } from '../ui';

export default function SavedMealsScreen({ navigation }) {
  const { savedMeals, loadingSaved, loadError, retryLoad } = useSavedMeals();
  return (
    <SafeAreaView style={styles.page} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">Kaydedilenler</Text>
        <Text style={styles.subtitle}>
          {loadingSaved || loadError ? 'Sevdiğin tarifler burada' : `${savedMeals.length} kayıtlı tarif`}
        </Text>
      </View>
      {loadingSaved || loadError ? (
        <RequestState loading={loadingSaved} loadingMessage="Kaydedilenler yükleniyor..."
          error={loadError} onRetry={retryLoad} />
      ) : (
        <FlatList data={savedMeals} keyExtractor={(item) => item.idMeal}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <MealCard meal={item} onPress={() => navigation.navigate('Detay', { meal: item })} />
          )}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyIcon}>🔖</Text>
              <Text style={styles.message}>Henüz kaydedilmiş tarif yok.</Text>
              <Text style={styles.message}>Liste'den bir tarif açıp Kaydet'e dokun.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}
