import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@apollo/client/react';
import { Ionicons } from '@expo/vector-icons';
import { GET_WALLETS, GET_TRANSACTIONS, GET_BUDGETS, GET_FINANCIAL_GOALS } from '@/lib/graphql/schemas';
import { RequireAuth } from '@/components/layout/require-auth';

export default function Dashboard() {
  const insets = useSafeAreaInsets();
  const { data: wData } = useQuery(GET_WALLETS);
  const { data: tData } = useQuery(GET_TRANSACTIONS, { variables: { limit: 5 } });
  const { data: bData } = useQuery(GET_BUDGETS);
  const { data: gData } = useQuery(GET_FINANCIAL_GOALS);

  const wallets: any[] = (wData as any)?.wallets ?? [];
  const transactions: any[] = (tData as any)?.transactions ?? [];
  const budgets: any[] = (bData as any)?.budgets ?? [];
  const goals: any[] = (gData as any)?.financialGoals ?? [];

  const totalBalance = wallets.reduce((s: number, w: any) => s + w.balance, 0);
  const income = transactions.filter((t: any) => t.type === 'INCOME').reduce((s: number, t: any) => s + t.amount, 0);
  const expense = transactions.filter((t: any) => t.type === 'EXPENSE').reduce((s: number, t: any) => s + t.amount, 0);

  const cards = [
    { label: 'Total Balance', value: `Rp ${totalBalance.toLocaleString('id-ID')}`, icon: 'wallet-outline', color: '#6366f1' },
    { label: 'Income', value: `Rp ${income.toLocaleString('id-ID')}`, icon: 'trending-up-outline', color: '#22c55e' },
    { label: 'Expense', value: `Rp ${expense.toLocaleString('id-ID')}`, icon: 'trending-down-outline', color: '#ef4444' },
  ];

  return (
    <RequireAuth>
      <ScrollView style={{ paddingTop: insets.top + 54 }} className="flex-1 bg-gray-50 px-4" contentContainerStyle={{ paddingBottom: 100 }}>
        <Text className="mb-1 text-2xl font-bold text-gray-900">Dashboard</Text>
        <Text className="mb-5 text-sm text-gray-500">Financial summary</Text>

        <View className="mb-6 gap-3">
          {cards.map((card) => (
            <View key={card.label} className="flex-row items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
              <View style={{ backgroundColor: card.color + '15' }} className="rounded-xl p-3">
                <Ionicons name={card.icon as any} size={22} color={card.color} />
              </View>
              <View className="flex-1">
                <Text className="text-sm text-gray-500">{card.label}</Text>
                <Text className="text-lg font-bold text-gray-900">{card.value}</Text>
              </View>
            </View>
          ))}
        </View>

        <Text className="mb-3 text-base font-semibold text-gray-700">Budgets ({budgets.length})</Text>
        <View className="mb-6 gap-2">
          {budgets.length === 0 && (
            <Text className="py-4 text-center text-sm text-gray-400">No budgets yet</Text>
          )}
          {budgets.map((b: any) => (
            <View key={b.id} className="rounded-2xl bg-white p-4 shadow-sm">
              <View className="flex-row items-center justify-between">
                <Text className="font-semibold text-gray-900">{b.category?.name ?? 'Budget'}</Text>
                <Text className="text-sm font-bold text-indigo-600">Rp {b.amount.toLocaleString('id-ID')}</Text>
              </View>
              <Text className="mt-1 text-xs text-gray-400 capitalize">{b.period} &middot; {b.wallet?.name}</Text>
            </View>
          ))}
        </View>

        <Text className="mb-3 text-base font-semibold text-gray-700">Goals ({goals.length})</Text>
        <View className="mb-8 gap-2">
          {goals.length === 0 && (
            <Text className="py-4 text-center text-sm text-gray-400">No goals yet</Text>
          )}
          {goals.map((g: any) => (
            <View key={g.id} className="rounded-2xl bg-white p-4 shadow-sm">
              <View className="flex-row items-center justify-between">
                <Text className="font-semibold text-gray-900">{g.name}</Text>
                <Text className="text-xs text-gray-400">{g.deadline ? new Date(g.deadline).toLocaleDateString('id-ID') : 'No deadline'}</Text>
              </View>
              <View className="mt-2 h-2 rounded-full bg-gray-200">
                <View
                  style={{ width: `${Math.min((g.currentAmount / g.targetAmount) * 100, 100)}%` }}
                  className="h-2 rounded-full bg-indigo-500"
                />
              </View>
              <Text className="mt-1 text-xs text-gray-500">
                Rp {g.currentAmount.toLocaleString('id-ID')} / Rp {g.targetAmount.toLocaleString('id-ID')}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </RequireAuth>
  );
}
