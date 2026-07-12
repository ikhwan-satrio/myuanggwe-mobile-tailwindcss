import { Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { authClient } from '@/lib/auth-client';

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  if (isPending) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <View className="h-8 w-8 animate-pulse rounded-full bg-gray-200" />
      </View>
    );
  }

  if (!session) {
    return (
      <View className="flex-1 items-center justify-center bg-white px-6">
        <View className="mb-6 rounded-full bg-indigo-50 p-5">
          <Ionicons name="lock-closed-outline" size={36} color="#6366f1" />
        </View>
        <Text className="mb-1 text-xl font-bold text-gray-900">Login Required</Text>
        <Text className="mb-8 text-center text-sm text-gray-500">
          Please sign in to access this feature
        </Text>
        <TouchableOpacity
          className="rounded-full bg-indigo-500 px-8 py-3 shadow-sm"
          onPress={() => router.push('/login')}
        >
          <Text className="text-base font-semibold text-white">Login / Register</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return <>{children}</>;
}
