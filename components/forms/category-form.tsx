import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useMutation } from '@apollo/client/react';
import { useForm } from '@tanstack/react-form';
import { CREATE_CATEGORY, GET_CATEGORIES } from '@/lib/graphql/schemas';
import { toast } from '@/components/ui/sonner';

const categoryTypes = ['INCOME', 'EXPENSE'];

interface Props {
  onSuccess?: () => void;
}

export function CategoryForm({ onSuccess }: Props) {
  const [createCategory, { loading }] = useMutation(CREATE_CATEGORY, {
    refetchQueries: [{ query: GET_CATEGORIES }],
  });

  const form = useForm({
    defaultValues: { name: '', icon: '🛒', type: 'EXPENSE' },
    onSubmit: async ({ value }) => {
      await createCategory({
        variables: { input: { name: value.name, icon: value.icon, type: value.type } },
      });
      toast('Category created', 'success');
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
              <Text className="pl-3 text-lg">🏷️</Text>
              <TextInput
                className="flex-1 px-3 py-3 text-base"
                placeholder="Category name"
                placeholderTextColor="#9ca3af"
                value={field.state.value}
                onChangeText={field.handleChange}
                onBlur={field.handleBlur}
              />
            </View>
          </View>
        )}
      </form.Field>

      <form.Field name="icon">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Icon</Text>
            <View className="flex-row items-center rounded-xl border border-gray-300 bg-white">
              <Text className="pl-3 text-lg">🎨</Text>
              <TextInput
                className="flex-1 px-3 py-3 text-base"
                placeholder="folder-outline"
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
              {categoryTypes.map((t) => (
                <TouchableOpacity
                  key={t}
                  className={`rounded-xl px-4 py-3 flex-1 items-center ${field.state.value === t ? 'bg-indigo-500' : 'bg-white border border-gray-300'}`}
                  onPress={() => field.handleChange(t)}
                >
                  <Text className={`text-sm font-semibold ${field.state.value === t ? 'text-white' : 'text-gray-600'}`}>
                    {t === 'INCOME' ? 'Income' : 'Expense'}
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
        <Text className="text-base font-semibold text-white">{loading ? 'Creating...' : 'Create Category'}</Text>
      </TouchableOpacity>
    </View>
  );
}
