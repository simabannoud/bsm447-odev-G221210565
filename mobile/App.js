import { SavedMealsProvider } from './src/storage/SavedMealsContext';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MealListScreen from './src/screens/MealListScreen';
import MealDetailScreen from './src/screens/MealDetailScreen';
import SavedMealsScreen from './src/screens/SavedMealsScreen';
import { COLORS } from './src/ui';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.primary,
    background: COLORS.background,
    card: COLORS.white,
    text: COLORS.text,
    border: COLORS.border,
  },
};

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarIcon: ({ color }) => (
          <Text style={{ fontSize: 22, color }}>
            {route.name === 'Liste' ? '🍣' : '🔖'}
          </Text>
        ),
      })}
    >
      <Tab.Screen name="Liste" component={MealListScreen} />
      <Tab.Screen name="Kaydedilenler" component={SavedMealsScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SavedMealsProvider>
      <NavigationContainer theme={theme}>
        <Stack.Navigator
          screenOptions={{
            headerTintColor: COLORS.primary,
            headerStyle: { backgroundColor: COLORS.background },
            contentStyle: { backgroundColor: COLORS.background },
          }}
        >
          <Stack.Screen
            name="AnaSekmeler"
            component={HomeTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Detay"
            component={MealDetailScreen}
            options={{ title: 'Tarif detayı' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      </SavedMealsProvider>
    </SafeAreaProvider>
  );
}
