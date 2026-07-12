import { Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { authClient } from '@/lib/auth-client';

export function Header() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  return (
    <View
      style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50, paddingTop: insets.top }}
      className="bg-white/95 border-b border-gray-200 px-4 pb-3 shadow-sm backdrop-blur"
    >
      {isPending ? (
        <View className="flex-row items-center justify-between">
          <View className="h-[22] w-20 rounded bg-gray-200" />
          <View className="h-[22] w-16 rounded bg-gray-200" />
        </View>
      ) : (
        <View className="flex-row items-center justify-between">
          <Text className="text-lg font-bold text-gray-900">MyUangGwe</Text>
          {session ? (
            <TouchableOpacity
              className="rounded-full bg-red-50 px-4 py-1.5"
              onPress={() => authClient.signOut()}
            >
              <Text className="text-sm font-semibold text-red-500">Logout</Text>
            </TouchableOpacity>
          ) : (
            <View className="flex-row gap-2">
              <TouchableOpacity
                className="rounded-full bg-indigo-50 px-4 py-1.5"
                onPress={() => router.push('/login')}
              >
                <Text className="text-sm font-semibold text-indigo-600">Login</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="rounded-full bg-indigo-500 px-4 py-1.5 shadow-sm"
                onPress={() => router.push('/login?tab=register')}
              >
                <Text className="text-sm font-semibold text-white">Register</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}
    </View>
  );
}
