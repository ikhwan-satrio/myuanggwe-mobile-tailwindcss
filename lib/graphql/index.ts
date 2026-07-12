import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client"
import { SetContextLink } from "@apollo/client/link/context"
import * as SecureStore from "expo-secure-store"
import { ApolloLink } from "@apollo/client"

const STORAGE_PREFIX = "myuanggwe-mobile"
const COOKIE_KEY = `${STORAGE_PREFIX}_cookie`

function getCookieString(raw: string | null): string {
  if (!raw) return ""
  try {
    const parsed = JSON.parse(raw) as Record<string, { value: string; expires: string | null }>
    return Object.entries(parsed)
      .filter(([, v]) => !v.expires || new Date(v.expires) > new Date())
      .map(([k, v]) => `${k}=${v.value}`)
      .join("; ")
  } catch {
    return ""
  }
}

const httpLink = new HttpLink({ uri: process.env.EXPO_PUBLIC_API_URL + "/api/graphql" })

const authLink = new SetContextLink(async (prevContext, _operation) => {
  const cookieRaw = await SecureStore.getItemAsync(COOKIE_KEY)
  const cookie = getCookieString(cookieRaw)
  return {
    headers: {
      ...(prevContext.headers as Record<string, string>),
      ...(cookie ? { Cookie: cookie } : {}),
    },
  }
})

export const client = new ApolloClient({
  link: ApolloLink.from([authLink, httpLink]),
  cache: new InMemoryCache(),
})
