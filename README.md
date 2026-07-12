# MyUangGwe

Aplikasi mobile manajemen keuangan pribadi yang dibangun dengan Expo & React Native.

## Fitur

- **Wallet** — Kelola beberapa akun (cash, bank, e-wallet) dengan mata uang berbeda (IDR, USD, EUR)
- **Transaksi** — Catat pemasukan, pengeluaran, dan transfer antar wallet
- **Budget** — Atur anggaran per minggu/bulan/tahun
- **Financial Goal** — Tetapkan target tabungan dengan deadline
- **Kategori** — Kategorikan transaksi (Income/Expense) dengan icon
- **Recurring Transaction** — Jadwalkan transaksi berulang (harian/mingguan/bulanan/tahunan)
- **Dashboard** — Ringkasan keuangan (total saldo, income, expense, budget, goal progress)

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Expo SDK 54, React Native 0.81 |
| Routing | expo-router v6 |
| Styling | NativeWind + Tailwind CSS v4 |
| GraphQL | Apollo Client v4 |
| Auth | Better Auth + expo-secure-store |
| Forms | @tanstack/react-form |
| Animations | react-native-reanimated |

## Getting Started

1. Install dependencies:

   ```bash
   bun install
   ```

2. Set environment variable di `.env`:

   ```
   EXPO_PUBLIC_API_URL="https://myuanggwe.vercel.app"
   ```

3. Jalankan app:

   ```bash
   bun start
   ```

## Project Structure

```
app/
├── (auth)/login.tsx          # Login & Register
├── (tabs)/
│   ├── index.tsx             # Home (wallet overview)
│   ├── dashboard.tsx         # Dashboard
│   ├── wallets.tsx           # Wallet management
│   ├── transactions.tsx      # Transaction management
│   └── settings/
│       ├── budget.tsx        # Budget management
│       ├── category.tsx      # Category management
│       ├── goals.tsx         # Financial goals
│       └── recurring.tsx     # Recurring transactions
components/
├── forms/                    # CRUD form components
├── layout/                   # Header, auth guard
└── ui/                       # Modal, toast
lib/
├── auth-client.ts            # Better Auth client
└── graphql/                  # Apollo Client & schemas
```

## Backend

API GraphQL di-host di: `https://myuanggwe.vercel.app/api/graphql`
