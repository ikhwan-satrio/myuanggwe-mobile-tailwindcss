import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useMutation, useQuery } from '@apollo/client/react';
import { useForm } from '@tanstack/react-form';
import { CREATE_TRANSACTION, GET_TRANSACTIONS, GET_WALLETS, GET_CATEGORIES } from '@/lib/graphql/schemas';
import { toast } from '@/components/ui/sonner';

const types = ['INCOME', 'EXPENSE', 'TRANSFER'];

interface Props {
  onSuccess?: () => void;
}

export function TransactionForm({ onSuccess }: Props) {
  const { data: wData } = useQuery(GET_WALLETS);
  const { data: cData } = useQuery(GET_CATEGORIES);
  const wallets: any[] = (wData as any)?.wallets ?? [];
  const categories: any[] = (cData as any)?.categories ?? [];

  const [createTransaction, { loading }] = useMutation(CREATE_TRANSACTION, {
    refetchQueries: [{ query: GET_TRANSACTIONS }],
  });

  const form = useForm({
    defaultValues: { amount: '', type: 'EXPENSE', description: '', walletId: '', toWalletId: '', categoryId: '', date: '' },
    onSubmit: async ({ value }) => {
      const input: any = {
        amount: parseFloat(value.amount) || 0,
        type: value.type,
        description: value.description,
        walletId: value.walletId || null,
        categoryId: value.categoryId || null,
        date: value.date || null,
      };
      if (value.type === 'TRANSFER') input.toWalletId = value.toWalletId || null;
      await createTransaction({ variables: { input } });
      toast('Transaction created', 'success');
      onSuccess?.();
    },
  });

  return (
    <View className="gap-4">
      <form.Field name="type">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Type</Text>
            <View className="flex-row gap-2">
              {types.map((t) => (
                <TouchableOpacity
                  key={t}
                  className={`rounded-xl px-4 py-3 flex-1 items-center ${field.state.value === t ? 'bg-indigo-500' : 'bg-white border border-gray-300'}`}
                  onPress={() => field.handleChange(t)}
                >
                  <Text className={`text-sm font-semibold ${field.state.value === t ? 'text-white' : 'text-gray-600'}`}>
                    {t.charAt(0) + t.slice(1).toLowerCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </form.Field>

      <form.Field name="amount">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Amount (IDR)</Text>
            <View className="flex-row items-center rounded-xl border border-gray-300 bg-white">
              <Text className="pl-3 text-lg">💰</Text>
              <TextInput
                className="flex-1 px-3 py-3 text-base"
                placeholder="100000"
                placeholderTextColor="#9ca3af"
                keyboardType="numeric"
                value={field.state.value}
                onChangeText={field.handleChange}
                onBlur={field.handleBlur}
              />
            </View>
          </View>
        )}
      </form.Field>

      <form.Field name="description">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Description</Text>
            <View className="flex-row items-center rounded-xl border border-gray-300 bg-white">
              <Text className="pl-3 text-lg">📝</Text>
              <TextInput
                className="flex-1 px-3 py-3 text-base"
                placeholder="e.g. Groceries"
                placeholderTextColor="#9ca3af"
                value={field.state.value}
                onChangeText={field.handleChange}
                onBlur={field.handleBlur}
              />
            </View>
          </View>
        )}
      </form.Field>

      <form.Field name="walletId">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Wallet</Text>
            <View className="flex-row flex-wrap gap-2">
              {wallets.map((w: any) => (
                <TouchableOpacity
                  key={w.id}
                  className={`rounded-xl px-4 py-3 ${field.state.value === w.id ? 'bg-indigo-500' : 'bg-white border border-gray-300'}`}
                  onPress={() => field.handleChange(w.id)}
                >
                  <Text className={`text-sm font-semibold ${field.state.value === w.id ? 'text-white' : 'text-gray-600'}`}>
                    {w.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </form.Field>

      <form.Field name="categoryId">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Category (optional)</Text>
            <View className="flex-row flex-wrap gap-2">
              {categories.map((c: any) => (
                <TouchableOpacity
                  key={c.id}
                  className={`rounded-xl px-4 py-3 ${field.state.value === c.id ? 'bg-indigo-500' : 'bg-white border border-gray-300'}`}
                  onPress={() => field.handleChange(field.state.value === c.id ? '' : c.id)}
                >
                  <Text className={`text-sm font-semibold ${field.state.value === c.id ? 'text-white' : 'text-gray-600'}`}>{c.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </form.Field>

      <form.Field name="toWalletId">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">To Wallet (for transfer)</Text>
            <View className="flex-row flex-wrap gap-2">
              {wallets.map((w: any) => (
                <TouchableOpacity
                  key={w.id}
                  className={`rounded-xl px-4 py-3 ${field.state.value === w.id ? 'bg-indigo-500' : 'bg-white border border-gray-300'}`}
                  onPress={() => field.handleChange(field.state.value === w.id ? '' : w.id)}
                >
                  <Text className={`text-sm font-semibold ${field.state.value === w.id ? 'text-white' : 'text-gray-600'}`}>{w.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </form.Field>

      <form.Field name="date">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Date (optional)</Text>
            <View className="flex-row items-center rounded-xl border border-gray-300 bg-white">
              <Text className="pl-3 text-lg">📅</Text>
              <TextInput
                className="flex-1 px-3 py-3 text-base"
                placeholder="2025-01-01"
                placeholderTextColor="#9ca3af"
                value={field.state.value}
                onChangeText={field.handleChange}
                onBlur={field.handleBlur}
              />
            </View>
          </View>
        )}
      </form.Field>

      <TouchableOpacity
        className={`mt-2 items-center rounded-xl bg-indigo-500 p-4 ${loading ? 'opacity-50' : ''}`}
        disabled={loading}
        onPress={form.handleSubmit}
      >
        <Text className="text-base font-semibold text-white">{loading ? 'Creating...' : 'Create Transaction'}</Text>
      </TouchableOpacity>
    </View>
  );
}
