import { FlatList, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@apollo/client/react';
import { Ionicons } from '@expo/vector-icons';
import { GET_WALLETS } from '@/lib/graphql/schemas';
import { RequireAuth } from '@/components/layout/require-auth';

const currencySymbol: Record<string, string> = { IDR: 'Rp', USD: '$', EUR: '€' };

export default function Home() {
  const insets = useSafeAreaInsets();
  const { data, loading } = useQuery(GET_WALLETS);
  const wallets: any[] = (data as any)?.wallets ?? [];

  const totalBalance = wallets.reduce((s: number, w: any) => s + w.balance, 0);

  return (
    <RequireAuth>
      <View style={{ paddingTop: insets.top + 46 }} className="flex-1 bg-gray-50 px-4">
        <Text className="mb-1 text-2xl font-bold text-gray-900">MyUangGwe</Text>
        <Text className="mb-6 text-sm text-gray-500">Your financial overview</Text>

        <View className="mb-6 rounded-2xl bg-indigo-500 p-5 shadow-lg">
          <Text className="text-sm font-medium text-indigo-100">Total Balance</Text>
          <Text className="mt-1 text-3xl font-bold text-white">
            Rp {totalBalance.toLocaleString('id-ID')}
          </Text>
          <Text className="mt-0.5 text-sm text-indigo-200">{wallets.length} wallets</Text>
        </View>

        {loading ? (
          <View className="gap-3">
            {[1, 2].map((i) => (
              <View key={i} className="h-20 animate-pulse rounded-2xl bg-gray-200" />
            ))}
          </View>
        ) : (
          <FlatList
            data={wallets}
            keyExtractor={(w: any) => w.id}
            contentContainerClassName="gap-3 pb-24"
            ListHeaderComponent={<Text className="mb-1 text-base font-semibold text-gray-700">Your Wallets</Text>}
            renderItem={({ item }: { item: any }) => (
              <View className="flex-row items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
                <View className="rounded-xl bg-indigo-50 p-3">
                  <Ionicons
                    name={item.type === 'cash' ? 'cash-outline' : item.type === 'bank' ? 'business-outline' : 'card-outline'}
                    size={22}
                    color="#6366f1"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-gray-900">{item.name}</Text>
                  <Text className="text-sm text-gray-400 capitalize">{item.type}</Text>
                </View>
                <Text className="text-base font-bold text-gray-900">
                  {currencySymbol[item.currency] ?? item.currency} {item.balance.toLocaleString('id-ID')}
                </Text>
              </View>
            )}
          />
        )}
      </View>
    </RequireAuth>
  );
}
