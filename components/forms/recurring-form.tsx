import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useMutation, useQuery } from '@apollo/client/react';
import { useForm } from '@tanstack/react-form';
import { CREATE_RECURRING_TRANSACTION, GET_RECURRING_TRANSACTIONS, GET_WALLETS, GET_CATEGORIES } from '@/lib/graphql/schemas';
import { toast } from '@/components/ui/sonner';

const frequencies = ['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'];
const types = ['INCOME', 'EXPENSE'];

interface Props {
  onSuccess?: () => void;
}

export function RecurringForm({ onSuccess }: Props) {
  const { data: wData } = useQuery(GET_WALLETS);
  const { data: cData } = useQuery(GET_CATEGORIES);
  const wallets: any[] = (wData as any)?.wallets ?? [];
  const categories: any[] = (cData as any)?.categories ?? [];

  const [createRecurring, { loading }] = useMutation(CREATE_RECURRING_TRANSACTION, {
    refetchQueries: [{ query: GET_RECURRING_TRANSACTIONS }],
  });

  const form = useForm({
    defaultValues: { amount: '', type: 'EXPENSE', description: '', frequency: 'MONTHLY', walletId: '', categoryId: '', startDate: '' },
    onSubmit: async ({ value }) => {
      await createRecurring({
        variables: {
          input: {
            amount: parseFloat(value.amount) || 0,
            type: value.type,
            description: value.description,
            frequency: value.frequency,
            walletId: value.walletId || null,
            categoryId: value.categoryId || null,
            startDate: value.startDate || null,
          },
        },
      });
      toast('Recurring transaction created', 'success');
      onSuccess?.();
    },
  });

  return (
    <View className="gap-4">
      <form.Field name="description">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Description</Text>
            <View className="flex-row items-center rounded-xl border border-gray-300 bg-white">
              <Text className="pl-3 text-lg">📝</Text>
              <TextInput
                className="flex-1 px-3 py-3 text-base"
                placeholder="e.g. Salary"
                placeholderTextColor="#9ca3af"
                value={field.state.value}
                onChangeText={field.handleChange}
                onBlur={field.handleBlur}
              />
            </View>
          </View>
        )}
      </form.Field>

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
                  <Text className={`text-sm font-semibold ${field.state.value === t ? 'text-white' : 'text-gray-600'}`}>{t}</Text>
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
                placeholder="1000000"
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

      <form.Field name="frequency">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Frequency</Text>
            <View className="flex-row flex-wrap gap-2">
              {frequencies.map((f) => (
                <TouchableOpacity
                  key={f}
                  className={`rounded-xl px-4 py-3 ${field.state.value === f ? 'bg-indigo-500' : 'bg-white border border-gray-300'}`}
                  onPress={() => field.handleChange(f)}
                >
                  <Text className={`text-sm font-semibold ${field.state.value === f ? 'text-white' : 'text-gray-600'}`}>
                    {f.charAt(0) + f.slice(1).toLowerCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </form.Field>

      <form.Field name="walletId">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Wallet (optional)</Text>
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

      <form.Field name="startDate">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Start Date (optional)</Text>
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
        <Text className="text-base font-semibold text-white">{loading ? 'Creating...' : 'Create Recurring'}</Text>
      </TouchableOpacity>
    </View>
  );
}
