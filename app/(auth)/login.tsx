import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { useForm } from '@tanstack/react-form';
import { authClient } from '@/lib/auth-client';
import { toast } from '@/components/ui/sonner';

function LoginForm() {
  const form = useForm({
    defaultValues: { email: '', password: '' },
    onSubmit: async ({ value }) => {
      await authClient.signIn.email(value, {
        onSuccess() {
          toast("login complete", "success")
          router.push('/')
        },
        onError({ error }) {
          toast(`error ${error.message}`, "error")
        },
      })
    },
  });

  return (
    <View className="gap-4">
      <form.Field name="email">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Email</Text>
            <TextInput
              className="rounded-lg border border-gray-300 px-4 py-3 text-base"
              placeholder="email@example.com"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
            />
            {field.state.meta.errors ? (
              <Text className="text-xs text-red-500">{field.state.meta.errors.join(', ')}</Text>
            ) : null}
          </View>
        )}
      </form.Field>
      <form.Field name="password">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Password</Text>
            <TextInput
              className="rounded-lg border border-gray-300 px-4 py-3 text-base"
              placeholder="Enter your password"
              placeholderTextColor="#9ca3af"
              secureTextEntry
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
            />
            {field.state.meta.errors ? (
              <Text className="text-xs text-red-500">{field.state.meta.errors.join(', ')}</Text>
            ) : null}
          </View>
        )}
      </form.Field>

      <form.Subscribe>
        {({ isSubmitting }) => (
          <TouchableOpacity
            className={`mt-2 items-center rounded-[28px] bg-indigo-500 p-4 shadow-md ${isSubmitting ? 'opacity-50' : ''}`}
            onPress={form.handleSubmit}
            disabled={isSubmitting}
          >
            <Text className="text-lg font-semibold text-white">Login</Text>
          </TouchableOpacity>
        )}
      </form.Subscribe>

    </View>
  );
}

function RegisterForm() {
  const form = useForm({
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
    onSubmit: async ({ value }) => {
      await authClient.signUp.email(value, {
        onSuccess() {
          toast("register complete", "success")
          router.push('/')
        },
        onError({ error }) {
          toast(`error ${error.message}`, "error")
        },
      })
    },
  });

  return (
    <View className="gap-4">
      <form.Field name="name">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Name</Text>
            <TextInput
              className="rounded-lg border border-gray-300 px-4 py-3 text-base"
              placeholder="Your name"
              placeholderTextColor="#9ca3af"
              autoCapitalize="words"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
            />
            {field.state.meta.errors ? (
              <Text className="text-xs text-red-500">{field.state.meta.errors.join(', ')}</Text>
            ) : null}
          </View>
        )}
      </form.Field>
      <form.Field name="email">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Email</Text>
            <TextInput
              className="rounded-lg border border-gray-300 px-4 py-3 text-base"
              placeholder="email@example.com"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
            />
            {field.state.meta.errors ? (
              <Text className="text-xs text-red-500">{field.state.meta.errors.join(', ')}</Text>
            ) : null}
          </View>
        )}
      </form.Field>
      <form.Field
        name="password"
        validators={{
          onChange: ({ value }) =>
            value.length > 0 && value.length < 6 ? 'Password must be at least 6 characters' : undefined,
        }}
      >
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Password</Text>
            <TextInput
              className="rounded-lg border border-gray-300 px-4 py-3 text-base"
              placeholder="Create a password"
              placeholderTextColor="#9ca3af"
              secureTextEntry
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
            />
            {field.state.meta.errors ? (
              <Text className="text-xs text-red-500">{field.state.meta.errors.join(', ')}</Text>
            ) : null}
          </View>
        )}
      </form.Field>
      <form.Field name="confirmPassword">
        {(field) => (
          <View className="gap-1">
            <Text className="text-sm font-medium text-gray-700">Confirm Password</Text>
            <TextInput
              className="rounded-lg border border-gray-300 px-4 py-3 text-base"
              placeholder="Confirm your password"
              placeholderTextColor="#9ca3af"
              secureTextEntry
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
            />
            {field.state.meta.errors ? (
              <Text className="text-xs text-red-500">{field.state.meta.errors.join(', ')}</Text>
            ) : null}
          </View>
        )}
      </form.Field>

      <form.Subscribe>
        {({ isSubmitting }) => (
          <TouchableOpacity
            className={`mt-2 items-center rounded-[28px] bg-indigo-500 p-4 shadow-md ${isSubmitting ? 'opacity-50' : ''}`}
            onPress={form.handleSubmit}
            disabled={isSubmitting}
          >
            <Text className="text-lg font-semibold text-white">Create Account</Text>
          </TouchableOpacity>
        )}
      </form.Subscribe>
    </View>
  );
}

export default function Login() {
  const insets = useSafeAreaInsets();
  const { tab } = useLocalSearchParams<{ tab?: string }>();
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(tab === 'register' ? 'register' : 'login');

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 justify-center bg-white px-6">
      <View className="mb-8 mt-4 items-center">
        <Text className="text-3xl font-bold text-gray-900">Welcome</Text>
        <Text className="mt-1 text-base text-gray-500">Sign in or create an account</Text>
      </View>

      <View className="mb-6 flex-row rounded-xl bg-gray-100 p-1">
        <TouchableOpacity
          className={`flex-1 rounded-lg py-3 ${activeTab === 'login' ? 'bg-white shadow-sm' : ''}`}
          onPress={() => setActiveTab('login')}
        >
          <Text
            className={`text-center text-base font-semibold ${activeTab === 'login' ? 'text-indigo-600' : 'text-gray-500'}`}
          >
            Login
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`flex-1 rounded-lg py-3 ${activeTab === 'register' ? 'bg-white shadow-sm' : ''}`}
          onPress={() => setActiveTab('register')}
        >
          <Text
            className={`text-center text-base font-semibold ${activeTab === 'register' ? 'text-indigo-600' : 'text-gray-500'}`}
          >
            Register
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'login' ? <LoginForm /> : <RegisterForm />}
    </View>
  );
}
