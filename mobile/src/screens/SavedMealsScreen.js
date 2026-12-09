import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../ui';

export default function SavedMealsScreen() {
  return (
    <SafeAreaView style={styles.page} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">Kaydedilenler</Text>
      </View>
      <View style={styles.center}>
        <Text style={styles.emptyIcon}>🔖</Text>
        <Text style={styles.message}>Henüz kaydedilmiş tarif yok.</Text>
      </View>
    </SafeAreaView>
  );
}
