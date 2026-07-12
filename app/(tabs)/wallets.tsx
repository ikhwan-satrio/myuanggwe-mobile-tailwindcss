import { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@apollo/client/react';
import { Ionicons } from '@expo/vector-icons';
import { GET_WALLETS } from '@/lib/graphql/schemas';
import { RequireAuth } from '@/components/layout/require-auth';
import { Modal } from '@/components/ui/modal';
import { WalletForm } from '@/components/forms/wallet-form';

const currencySymbol: Record<string, string> = { IDR: 'Rp', USD: '$', EUR: '€' };
const typeIcons: Record<string, string> = { cash: 'cash-outline', bank: 'business-outline', ewallet: 'card-outline' };

export default function Wallets() {
  const insets = useSafeAreaInsets();
  const [modal, setModal] = useState(false);
  const { data, loading } = useQuery(GET_WALLETS);
  const wallets: any[] = (data as any)?.wallets ?? [];

  const totalBalance = wallets.reduce((s: number, w: any) => s + w.balance, 0);

  return (
    <RequireAuth>
      <View style={{ paddingTop: insets.top + 46 }} className="flex-1 bg-gray-50 px-4">
        <View className="flex-row items-center justify-between mb-1">
          <Text className="text-2xl font-bold text-gray-900">Wallets</Text>
          <TouchableOpacity className="rounded-full bg-indigo-500 p-2 shadow-sm" onPress={() => setModal(true)}>
            <Ionicons name="add" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text className="mb-5 text-sm text-gray-500">Manage your accounts</Text>

        <Modal visible={modal} onClose={() => setModal(false)}>
          <Text className="mb-4 text-xl font-bold text-gray-900">New Wallet</Text>
          <WalletForm onSuccess={() => setModal(false)} />
        </Modal>

        <View className="mb-5 rounded-2xl bg-indigo-500 p-5 shadow-lg">
          <Text className="text-sm font-medium text-indigo-100">Combined Balance</Text>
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
            ListEmptyComponent={<Text className="py-10 text-center text-sm text-gray-400">No wallets yet</Text>}
            renderItem={({ item }: { item: any }) => (
              <View className="flex-row items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
                <View className="rounded-xl bg-indigo-50 p-3">
                  <Ionicons name={(typeIcons[item.type] ?? 'wallet-outline') as any} size={22} color="#6366f1" />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-gray-900">{item.name}</Text>
                  <Text className="text-xs text-gray-400 capitalize">{item.type}</Text>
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
