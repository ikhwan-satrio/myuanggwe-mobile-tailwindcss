import { Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { authClient } from '@/lib/auth-client';

const mainMenu = [
  { name: 'budget', label: 'Budget', icon: 'wallet-outline' as const, desc: 'Manage your spending limits' },
  { name: 'category', label: 'Category', icon: 'folder-outline' as const, desc: 'Organize your transactions' },
];

const otherMenu = [
  { name: 'goals', label: 'Goals', icon: 'flag-outline' as const, desc: 'Track your financial targets' },
  { name: 'recurring', label: 'Recurring', icon: 'repeat-outline' as const, desc: 'Manage recurring bills' },
];

export default function Settings() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data: session } = authClient.useSession();

  return (
    <View style={{ paddingTop: insets.top + 46 }} className="flex-1 bg-gray-50 px-4">
      <View className="mb-6">
        <Text className="text-2xl font-bold text-gray-900">Settings</Text>
        <Text className="mt-0.5 text-sm text-gray-500">Manage your account</Text>
      </View>

      <View className="mb-6 rounded-2xl bg-white p-4 shadow-sm">
        <View className="flex-row items-center gap-3">
          <View className="rounded-full bg-indigo-100 p-3">
            <Ionicons name="person-outline" size={22} color="#6366f1" />
          </View>
          <View className="flex-1">
            <Text className="text-base font-semibold text-gray-900">
              {session ? session.user?.name ?? 'User' : 'Guest'}
            </Text>
            <Text className="text-sm text-gray-500">
              {session ? session.user?.email ?? '' : 'Sign in to sync your data'}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
        </View>
      </View>

      <Text className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Main</Text>
      <View className="mb-6 gap-2">
        {mainMenu.map((item) => (
          <TouchableOpacity
            key={item.name}
            className="flex-row items-center gap-3 rounded-2xl bg-white px-4 py-4 shadow-sm"
            onPress={() => router.push(`/(tabs)/settings/${item.name}` as any)}
          >
            <View className="rounded-xl bg-indigo-50 p-2.5">
              <Ionicons name={item.icon} size={22} color="#6366f1" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-semibold text-gray-900">{item.label}</Text>
              <Text className="text-sm text-gray-400">{item.desc}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#d1d5db" />
          </TouchableOpacity>
        ))}
      </View>

      <Text className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Other</Text>
      <View className="gap-2">
        {otherMenu.map((item) => (
          <TouchableOpacity
            key={item.name}
            className="flex-row items-center gap-3 rounded-2xl bg-white px-4 py-4 shadow-sm"
            onPress={() => router.push(`/(tabs)/settings/${item.name}` as any)}
          >
            <View className="rounded-xl bg-indigo-50 p-2.5">
              <Ionicons name={item.icon} size={22} color="#6366f1" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-semibold text-gray-900">{item.label}</Text>
              <Text className="text-sm text-gray-400">{item.desc}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#d1d5db" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
