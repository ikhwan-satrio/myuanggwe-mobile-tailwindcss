import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useMutation, useQuery } from '@apollo/client/react';
import { useForm } from '@tanstack/react-form';
import { CREATE_FINANCIAL_GOAL, GET_FINANCIAL_GOALS, GET_WALLETS } from '@/lib/graphql/schemas';
import { toast } from '@/components/ui/sonner';

interface Props {
  onSuccess?: () => void;
}

export function GoalForm({ onSuccess }: Props) {
  const { data: wData } = useQuery(GET_WALLETS);
  const wallets: any[] = (wData as any)?.wallets ?? [];

  const [createGoal, { loading }] = useMutation(CREATE_FINANCIAL_GOAL, {
    refetchQueries: [{ query: GET_FINANCIAL_GOALS }],
  });

  const form = useForm({
    defaultValues: { name: '', targetAmount: '', currentAmount: '0', deadline: '', walletId: '' },
    onSubmit: async ({ value }) => {
      await createGoal({
        variables: {
          input: {
            name: value.name,
            targetAmount: parseFloat(value.targetAmount) || 0,
            currentAmount: parseFloat(value.currentAmount) || 0,
            deadline: value.deadline || null,
            walletId: value.walletId || null,
          },
        },
      });
      toast('Goal created', 'success');
      onSuccess?.();
    },
  });

  return (
    <View className="gap-4">
      <form.Field name="name">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Goal Name</Text>
            <View className="flex-row items-center rounded-xl border border-gray-300 bg-white">
              <Text className="pl-3 text-lg">🎯</Text>
              <TextInput
                className="flex-1 px-3 py-3 text-base"
                placeholder="e.g. New Car"
                placeholderTextColor="#9ca3af"
                value={field.state.value}
                onChangeText={field.handleChange}
                onBlur={field.handleBlur}
              />
            </View>
          </View>
        )}
      </form.Field>

      <form.Field name="targetAmount">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Target Amount (IDR)</Text>
            <View className="flex-row items-center rounded-xl border border-gray-300 bg-white">
              <Text className="pl-3 text-lg">💲</Text>
              <TextInput
                className="flex-1 px-3 py-3 text-base"
                placeholder="10000000"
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

      <form.Field name="currentAmount">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Current Amount (IDR)</Text>
            <View className="flex-row items-center rounded-xl border border-gray-300 bg-white">
              <Text className="pl-3 text-lg">💰</Text>
              <TextInput
                className="flex-1 px-3 py-3 text-base"
                placeholder="0"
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

      <form.Field name="deadline">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Deadline (optional)</Text>
            <View className="flex-row items-center rounded-xl border border-gray-300 bg-white">
              <Text className="pl-3 text-lg">📅</Text>
              <TextInput
                className="flex-1 px-3 py-3 text-base"
                placeholder="2025-12-31"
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
            <Text className="text-sm font-medium text-gray-700">Wallet (optional)</Text>
            <View className="flex-row flex-wrap gap-2">
              {wallets.map((w: any) => (
                <TouchableOpacity
                  key={w.id}
                  className={`rounded-xl px-4 py-3 ${field.state.value === w.id ? 'bg-indigo-500' : 'bg-white border border-gray-300'}`}
                  onPress={() => field.handleChange(field.state.value === w.id ? '' : w.id)}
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

      <TouchableOpacity
        className={`mt-2 items-center rounded-xl bg-indigo-500 p-4 ${loading ? 'opacity-50' : ''}`}
        disabled={loading}
        onPress={form.handleSubmit}
      >
        <Text className="text-base font-semibold text-white">{loading ? 'Creating...' : 'Create Goal'}</Text>
      </TouchableOpacity>
    </View>
  );
}
