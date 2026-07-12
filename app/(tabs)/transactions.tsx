import { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@apollo/client/react';
import { Ionicons } from '@expo/vector-icons';
import { GET_TRANSACTIONS } from '@/lib/graphql/schemas';
import { RequireAuth } from '@/components/layout/require-auth';
import { Modal } from '@/components/ui/modal';
import { TransactionForm } from '@/components/forms/transaction-form';

const typeColors: Record<string, { bg: string; text: string; icon: string }> = {
  INCOME: { bg: '#dcfce7', text: '#166534', icon: '#22c55e' },
  EXPENSE: { bg: '#fce4ec', text: '#c62828', icon: '#ef5350' },
  TRANSFER: { bg: '#e0f2fe', text: '#075985', icon: '#0ea5e9' },
};

export default function Transactions() {
  const insets = useSafeAreaInsets();
  const [modal, setModal] = useState(false);
  const [filter, setFilter] = useState<'ALL' | 'INCOME' | 'EXPENSE'>('ALL');
  const { data, loading } = useQuery(GET_TRANSACTIONS, { variables: { limit: 50 } });
  const transactions: any[] = (data as any)?.transactions ?? [];

  const filtered = transactions.filter((t: any) => filter === 'ALL' || t.type === filter);

  return (
    <RequireAuth>
      <View style={{ paddingTop: insets.top + 46 }} className="flex-1 bg-gray-50 px-4">
        <View className="flex-row items-center justify-between mb-1">
          <Text className="text-2xl font-bold text-gray-900">Transactions</Text>
          <TouchableOpacity className="rounded-full bg-indigo-500 p-2 shadow-sm" onPress={() => setModal(true)}>
            <Ionicons name="add" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text className="mb-4 text-sm text-gray-500">Track your spending</Text>

        <Modal visible={modal} onClose={() => setModal(false)}>
          <Text className="mb-4 text-xl font-bold text-gray-900">New Transaction</Text>
          <TransactionForm onSuccess={() => setModal(false)} />
        </Modal>

        <View className="mb-4 flex-row gap-2">
          {(['ALL', 'INCOME', 'EXPENSE'] as const).map((f) => (
            <TouchableOpacity
              key={f}
              className={`rounded-full px-4 py-2 ${filter === f ? 'bg-indigo-500' : 'bg-white'}`}
              onPress={() => setFilter(f)}
            >
              <Text className={`text-sm font-semibold ${filter === f ? 'text-white' : 'text-gray-600'}`}>
                {f === 'ALL' ? 'All' : f === 'INCOME' ? 'Income' : 'Expense'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {loading ? (
          <View className="gap-3">
            {[1, 2, 3].map((i) => (
              <View key={i} className="h-16 animate-pulse rounded-2xl bg-gray-200" />
            ))}
          </View>
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(t: any) => t.id}
            contentContainerClassName="gap-2 pb-24"
            ListEmptyComponent={<Text className="py-10 text-center text-sm text-gray-400">No transactions found</Text>}
            renderItem={({ item }: { item: any }) => {
              const c = typeColors[item.type] ?? typeColors.EXPENSE;
              return (
                <View className="flex-row items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-sm">
                  <View style={{ backgroundColor: c.bg }} className="rounded-xl p-2.5">
                    <Ionicons
                      name={item.type === 'INCOME' ? 'arrow-down-outline' : item.type === 'EXPENSE' ? 'arrow-up-outline' : 'swap-horizontal-outline'}
                      size={18}
                      color={c.icon}
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-gray-900" numberOfLines={1}>
                      {item.description || (item.type === 'TRANSFER' ? `${item.wallet?.name} → ${item.toWallet?.name}` : item.category?.name)}
                    </Text>
                    <Text className="text-xs text-gray-400">
                      {item.category?.name && `${item.category.name} · `}{item.date ? new Date(item.date).toLocaleDateString('id-ID') : ''}
                    </Text>
                  </View>
                  <Text style={{ color: c.text }} className="text-base font-bold">
                    {item.type === 'INCOME' ? '+' : '-'}Rp {item.amount.toLocaleString('id-ID')}
                  </Text>
                </View>
              );
            }}
          />
        )}
      </View>
    </RequireAuth>
  );
}
