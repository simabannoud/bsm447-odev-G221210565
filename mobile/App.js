import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.emoji}>🍣</Text>
      <Text style={styles.title}>Japon Sofrası</Text>
      <Text style={styles.subtitle}>Japon mutfağını keşfet</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Bir tarif, yeni bir lezzet.</Text>
        <Text style={styles.description}>
          Japon yemeklerini keşfet, tariflerini incele ve sevdiğin
          lezzetleri bir arada tut.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F2',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#A32724',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#63534B',
    textAlign: 'center',
    marginTop: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    maxWidth: 420,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EADDD3',
    padding: 24,
    marginTop: 32,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#342721',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 25,
    color: '#63534B',
    textAlign: 'center',
  },
});
