import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useMutation } from '@apollo/client/react';
import { useForm } from '@tanstack/react-form';
import { CREATE_WALLET, GET_WALLETS } from '@/lib/graphql/schemas';
import { toast } from '@/components/ui/sonner';
import { useState } from 'react';

const walletTypes = ['cash', 'bank', 'ewallet'];
const currencies = ['IDR', 'USD', 'EUR'];

interface Props {
  onSuccess?: () => void;
}

export function WalletForm({ onSuccess }: Props) {
  const [createWallet, { loading }] = useMutation(CREATE_WALLET, {
    refetchQueries: [{ query: GET_WALLETS }],
  });

  const form = useForm({
    defaultValues: { name: '', type: 'cash', balance: '', currency: 'IDR' },
    onSubmit: async ({ value }) => {
      await createWallet({
        variables: { input: { name: value.name, type: value.type, balance: parseFloat(value.balance) || 0, currency: value.currency } },
      });
      toast('Wallet created', 'success');
      onSuccess?.();
    },
  });

  return (
    <View className="gap-4">
      <form.Field name="name">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Name</Text>
            <View className="flex-row items-center rounded-xl border border-gray-300 bg-white">
              <Text className="pl-3 text-lg">👛</Text>
              <TextInput
                className="flex-1 px-3 py-3 text-base"
                placeholder="Wallet name"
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
              {walletTypes.map((t) => (
                <TouchableOpacity
                  key={t}
                  className={`rounded-xl px-4 py-3 flex-1 items-center ${field.state.value === t ? 'bg-indigo-500' : 'bg-white border border-gray-300'}`}
                  onPress={() => field.handleChange(t)}
                >
                  <Text className={`text-sm font-semibold ${field.state.value === t ? 'text-white' : 'text-gray-600'}`}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </form.Field>

      <form.Field name="balance">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Initial Balance</Text>
            <View className="flex-row items-center rounded-xl border border-gray-300 bg-white">
              <Text className="pl-3 text-lg">💵</Text>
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

      <form.Field name="currency">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Currency</Text>
            <View className="flex-row gap-2">
              {currencies.map((c) => (
                <TouchableOpacity
                  key={c}
                  className={`rounded-xl px-4 py-3 flex-1 items-center ${field.state.value === c ? 'bg-indigo-500' : 'bg-white border border-gray-300'}`}
                  onPress={() => field.handleChange(c)}
                >
                  <Text className={`text-sm font-semibold ${field.state.value === c ? 'text-white' : 'text-gray-600'}`}>{c}</Text>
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
        <Text className="text-base font-semibold text-white">{loading ? 'Creating...' : 'Create Wallet'}</Text>
      </TouchableOpacity>
    </View>
  );
}
