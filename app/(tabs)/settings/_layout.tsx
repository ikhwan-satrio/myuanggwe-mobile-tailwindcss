import { Stack } from 'expo-router';

export default function SettingsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: 'Settings' }} />
      <Stack.Screen name="budget" options={{ title: 'Budget', animation: 'slide_from_right' }} />
      <Stack.Screen name="category" options={{ title: 'Category', animation: 'slide_from_right' }} />
      <Stack.Screen name="goals" options={{ title: 'Goals', animation: 'slide_from_right' }} />
      <Stack.Screen name="recurring" options={{ title: 'Recurring', animation: 'slide_from_right' }} />
    </Stack>
  );
}
