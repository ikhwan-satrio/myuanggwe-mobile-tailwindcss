import { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@apollo/client/react';
import { Ionicons } from '@expo/vector-icons';
import { GET_CATEGORIES } from '@/lib/graphql/schemas';
import { RequireAuth } from '@/components/layout/require-auth';
import { Modal } from '@/components/ui/modal';
import { CategoryForm } from '@/components/forms/category-form';

export default function Category() {
  const insets = useSafeAreaInsets();
  const [modal, setModal] = useState(false);
  const [type, setType] = useState<'INCOME' | 'EXPENSE'>('EXPENSE');
  const { data, loading } = useQuery(GET_CATEGORIES, { variables: { type } });
  const categories: any[] = (data as any)?.categories ?? [];

  return (
    <RequireAuth>
      <View style={{ paddingTop: insets.top + 46 }} className="flex-1 bg-gray-50 px-4">
        <View className="flex-row items-center justify-between mb-1">
          <Text className="text-2xl font-bold text-gray-900">Category</Text>
          <TouchableOpacity className="rounded-full bg-indigo-500 p-2 shadow-sm" onPress={() => setModal(true)}>
            <Ionicons name="add" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text className="mb-4 text-sm text-gray-500">Organize your transactions</Text>

        <Modal visible={modal} onClose={() => setModal(false)}>
          <Text className="mb-4 text-xl font-bold text-gray-900">New Category</Text>
          <CategoryForm onSuccess={() => setModal(false)} />
        </Modal>

        <View className="mb-4 flex-row gap-2">
          {(['INCOME', 'EXPENSE'] as const).map((f) => (
            <TouchableOpacity
              key={f}
              className={`rounded-full px-5 py-2 ${type === f ? 'bg-indigo-500' : 'bg-white'}`}
              onPress={() => setType(f)}
            >
              <Text className={`text-sm font-semibold ${type === f ? 'text-white' : 'text-gray-600'}`}>
                {f === 'INCOME' ? 'Income' : 'Expense'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {loading ? (
          <View className="flex-row flex-wrap gap-3">
            {[1, 2, 3].map((i) => (
              <View key={i} className="h-24 w-[47%] animate-pulse rounded-2xl bg-gray-200" />
            ))}
          </View>
        ) : (
          <FlatList
            data={categories}
            keyExtractor={(c: any) => c.id}
            numColumns={2}
            columnWrapperClassName="gap-3"
            contentContainerClassName="gap-3 pb-24"
            ListEmptyComponent={<Text className="py-10 text-center text-sm text-gray-400">No categories</Text>}
            renderItem={({ item }: { item: any }) => (
              <View className="flex-1 items-center gap-2 rounded-2xl bg-white p-4 shadow-sm">
                <View className="rounded-xl bg-indigo-50 p-3">
                  <Ionicons name={item.icon ?? 'folder-outline'} size={24} color="#6366f1" />
                </View>
                <Text className="text-sm font-semibold text-gray-900 text-center">{item.name}</Text>
                <Text className="text-xs text-gray-400 capitalize">{item.type?.toLowerCase()}</Text>
              </View>
            )}
          />
        )}
      </View>
    </RequireAuth>
  );
}
