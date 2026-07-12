import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@apollo/client/react';
import { Ionicons } from '@expo/vector-icons';
import { GET_RECURRING_TRANSACTIONS } from '@/lib/graphql/schemas';
import { RequireAuth } from '@/components/layout/require-auth';

const typeColors: Record<string, { bg: string; text: string }> = {
  INCOME: { bg: '#dcfce7', text: '#166534' },
  EXPENSE: { bg: '#fce4ec', text: '#c62828' },
};

const freqLabel: Record<string, string> = {
  DAILY: 'Every day', WEEKLY: 'Every week', MONTHLY: 'Every month', YEARLY: 'Every year',
};

export default function Recurring() {
  const insets = useSafeAreaInsets();
  const { data, loading } = useQuery(GET_RECURRING_TRANSACTIONS, { variables: { isActive: true } });
  const recurring: any[] = (data as any)?.recurringTransactions ?? [];

  return (
    <RequireAuth>
      <View style={{ paddingTop: insets.top + 46 }} className="flex-1 bg-gray-50 px-4">
        <Text className="mb-1 text-2xl font-bold text-gray-900">Recurring</Text>
        <Text className="mb-5 text-sm text-gray-500">Manage recurring bills & income</Text>

        {loading ? (
          <View className="gap-3">
            {[1, 2, 3].map((i) => (
              <View key={i} className="h-24 animate-pulse rounded-2xl bg-gray-200" />
            ))}
          </View>
        ) : (
          <FlatList
            data={recurring}
            keyExtractor={(r: any) => r.id}
            contentContainerClassName="gap-3 pb-24"
            ListEmptyComponent={<Text className="py-10 text-center text-sm text-gray-400">No recurring transactions</Text>}
            renderItem={({ item }: { item: any }) => {
              const c = typeColors[item.type] ?? typeColors.EXPENSE;
              return (
                <View className="rounded-2xl bg-white p-4 shadow-sm">
                  <View className="flex-row items-center gap-3">
                    <View style={{ backgroundColor: c.bg }} className="rounded-xl p-2.5">
                      <Ionicons
                        name={item.type === 'INCOME' ? 'arrow-down-outline' : 'arrow-up-outline'}
                        size={18}
                        color={c.text}
                      />
                    </View>
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-gray-900">{item.description || 'Untitled'}</Text>
                      <Text className="text-xs text-gray-400">
                        {freqLabel[item.frequency] ?? item.frequency} &middot; {item.category?.name ?? 'No category'}
                        {item.nextRunDate ? ` · Next: ${new Date(item.nextRunDate).toLocaleDateString('id-ID')}` : ''}
                      </Text>
                    </View>
                    <Text style={{ color: c.text }} className="text-base font-bold">
                      Rp {item.amount.toLocaleString('id-ID')}
                    </Text>
                  </View>
                </View>
              );
            }}
          />
        )}
      </View>
    </RequireAuth>
  );
}
