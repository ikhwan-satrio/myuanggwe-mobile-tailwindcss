import '../global.css';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { ApolloProvider } from '@apollo/client/react';
import { client } from '@/lib/graphql';
import { Header } from '@/components/layout/app-header';
import { ToastProvider } from '@/components/ui/sonner';

export default function Layout() {
  return (
    <ApolloProvider client={client}>
      <SafeAreaProvider>
        <ToastProvider>
        <Header />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ title: 'Home', animation: 'slide_from_left' }} />
          <Stack.Screen name="(auth)" options={{ title: 'Auth', animation: 'slide_from_left' }} />
          <Stack.Screen name="details" options={{ title: 'Details', animation: 'slide_from_left' }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        </ToastProvider>
      </SafeAreaProvider>
    </ApolloProvider>
  );
}
