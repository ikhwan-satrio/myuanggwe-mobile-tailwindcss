import { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@apollo/client/react';
import { Ionicons } from '@expo/vector-icons';
import { GET_FINANCIAL_GOALS } from '@/lib/graphql/schemas';
import { RequireAuth } from '@/components/layout/require-auth';
import { Modal } from '@/components/ui/modal';
import { GoalForm } from '@/components/forms/goal-form';

export default function Goals() {
  const insets = useSafeAreaInsets();
  const [modal, setModal] = useState(false);
  const { data, loading } = useQuery(GET_FINANCIAL_GOALS);
  const goals: any[] = (data as any)?.financialGoals ?? [];

  return (
    <RequireAuth>
      <View style={{ paddingTop: insets.top + 46 }} className="flex-1 bg-gray-50 px-4">
        <View className="flex-row items-center justify-between mb-1">
          <Text className="text-2xl font-bold text-gray-900">Goals</Text>
          <TouchableOpacity className="rounded-full bg-indigo-500 p-2 shadow-sm" onPress={() => setModal(true)}>
            <Ionicons name="add" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text className="mb-5 text-sm text-gray-500">Track your financial targets</Text>

        <Modal visible={modal} onClose={() => setModal(false)}>
          <Text className="mb-4 text-xl font-bold text-gray-900">New Goal</Text>
          <GoalForm onSuccess={() => setModal(false)} />
        </Modal>

        {loading ? (
          <View className="gap-3">
            {[1, 2].map((i) => (
              <View key={i} className="h-28 animate-pulse rounded-2xl bg-gray-200" />
            ))}
          </View>
        ) : (
          <FlatList
            data={goals}
            keyExtractor={(g: any) => g.id}
            contentContainerClassName="gap-3 pb-24"
            ListEmptyComponent={<Text className="py-10 text-center text-sm text-gray-400">No goals yet</Text>}
            renderItem={({ item }: { item: any }) => {
              const progress = Math.min((item.currentAmount / item.targetAmount) * 100, 100);
              return (
                <View className="rounded-2xl bg-white p-4 shadow-sm">
                  <View className="flex-row items-center gap-3">
                    <View className="rounded-xl bg-indigo-50 p-2.5">
                      <Ionicons name="flag-outline" size={20} color="#6366f1" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-gray-900">{item.name}</Text>
                      <Text className="text-xs text-gray-400">{item.wallet?.name}</Text>
                    </View>
                    <Text className="text-xs text-gray-400">
                      {item.deadline ? new Date(item.deadline).toLocaleDateString('id-ID') : 'No deadline'}
                    </Text>
                  </View>

                  <View className="mt-3 h-2.5 rounded-full bg-gray-200">
                    <View style={{ width: `${progress}%` }} className="h-2.5 rounded-full bg-indigo-500" />
                  </View>

                  <View className="mt-1.5 flex-row justify-between">
                    <Text className="text-xs text-gray-500">
                      Rp {item.currentAmount.toLocaleString('id-ID')}
                    </Text>
                    <Text className="text-xs font-semibold text-indigo-600">{progress.toFixed(0)}%</Text>
                    <Text className="text-xs text-gray-500">
                      Rp {item.targetAmount.toLocaleString('id-ID')}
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
