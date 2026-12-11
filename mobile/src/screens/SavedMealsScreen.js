import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSavedMeals } from '../storage/SavedMealsContext';
import { MealCard, styles } from '../ui';

export default function SavedMealsScreen({ navigation }) {
  const { savedMeals, ready } = useSavedMeals();
  return (
    <SafeAreaView style={styles.page} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">Kaydedilenler</Text>
      </View>
      <FlatList data={savedMeals} keyExtractor={(item) => item.idMeal}
        contentContainerStyle={{ padding: 20, flexGrow: 1 }}
        renderItem={({ item }) => <MealCard meal={item} onPress={() => navigation.navigate('Detay', { meal: item })} />}
        ListEmptyComponent={<View style={styles.center}>
          <Text style={styles.emptyIcon}>🔖</Text>
          <Text style={styles.message}>{ready ? 'Henüz kaydedilmiş tarif yok.' : 'Kayıtlar okunuyor. Okuma başarısızsa uygulamayı yeniden açın.'}</Text>
        </View>}
      />
    </SafeAreaView>
  );
}
