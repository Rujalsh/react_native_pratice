# Mob App — VS Code Project Layout

This document explains where the app's code lives and what each area is responsible for.

## Top-level layout

```text
mob_app/
├── src/                 Application source code
├── assets/              Images, icons, and splash assets
├── supabase/            Supabase Edge Functions and database config
├── app.json             Expo app configuration
├── package.json         Dependencies and scripts
├── eas.json             EAS build profiles
├── global.css           Global NativeWind styles
├── tailwind.config.js   NativeWind/Tailwind theme
├── babel.config.js      Babel configuration
├── metro.config.js      Metro bundler configuration
├── tsconfig.json        TypeScript path aliases and compiler settings
├── eslint.config.js     ESLint rules
├── AGENTS.md            Project-specific development instructions
└── README.md            General project notes
```

## `src/` application source

```text
src/
├── app/         Expo Router screens and layouts
├── components/  Reusable UI components and modals
├── constants/   Shared fixed values and theme colors
├── hooks/       React Query hooks, mutations, and app lifecycle hooks
├── lib/         Services, Supabase client, schemas, utilities, and query setup
├── store/       Zustand app state
└── types/       Shared TypeScript types
```

## Navigation and screens — `src/app/`

Expo Router uses the file system: every screen file under `src/app/` becomes a route.
Files named `_layout.tsx` define navigation or providers and are not screens themselves.

```text
src/app/
├── _layout.tsx                 Root providers and app-wide setup
├── index.tsx                   Entry route / initial redirect
│
├── (auth)/                     Authentication route group
│   ├── _layout.tsx             Auth stack layout
│   ├── sign-in.tsx             Sign-in screen
│   └── sign-up.tsx             Sign-up screen
│
└── (root)/                     Signed-in route group
    ├── _layout.tsx             Auth guard, user sync, onboarding redirect
    ├── onboarding.tsx          Initial user setup screen
    │
    └── (tabs)/                 Main tab navigator
        ├── _layout.tsx         Native tab bar configuration
        ├── index.tsx           Home dashboard
        ├── transactions.tsx    Transactions list and search/filter UI
        ├── add-transaction.tsx Add transaction form and receipt/voice flows
        ├── assistant.tsx       AI chat screen
        └── profile.tsx         Profile and account/settings screen
```

### Main route flow

```text
src/app/index.tsx
        │
        ├── signed out  →  (auth)/sign-in.tsx
        │                 (auth)/sign-up.tsx
        │
        └── signed in   →  (root)/_layout.tsx
                              ├── onboarding.tsx, if setup is incomplete
                              └── (tabs)/
                                    ├── Home
                                    ├── Transactions
                                    ├── Add
                                    ├── Assistant
                                    └── Profile
```

## Reusable UI — `src/components/`

| File | Purpose |
|---|---|
| `AIActionCard.tsx` | Dashboard action card for receipt scan, voice, or manual entry |
| `AccountModal.tsx` | Create/edit account form |
| `BudgetModal.tsx` | Create/edit budget form |
| `CalendarPicker.tsx` | Date selection UI |
| `CurrencyPicker.tsx` | Currency search and selection modal |
| `FormSheetModal.tsx` | Shared bottom-sheet style form wrapper |
| `GradientIconButton.tsx` | Reusable gradient icon button |
| `PillGroup.tsx` | Selectable pill/button group |
| `ReceiptScannerModal.tsx` | Camera receipt scanning flow |
| `TransactionRow.tsx` | Transaction list row |
| `VoiceRecorderModal.tsx` | Voice recording and transaction extraction flow |

## Data hooks — `src/hooks/`

### Queries

- `queries/useAccountsQuery.ts` — loads accounts.
- `queries/useBudgetQuery.ts` — loads the current budget.
- `queries/useTransactionsQuery.ts` — loads transactions.

### Mutations

- `mutations/useAccountMutations.ts` — create, update, and delete accounts.
- `mutations/useBudegtMutations.ts` — budget mutations. The filename contains the existing `Budegt` spelling.
- `mutations/useTransactionMutations.ts` — create, update, and delete transactions.

### App hooks

- `useUserSync.ts` — synchronizes the Clerk user with local/Supabase state.
- `useSupabse.ts` — Supabase authentication/client helper. The filename contains the existing `Supabse` spelling.

## Services and infrastructure — `src/lib/`

```text
src/lib/
├── supabase.ts                 Supabase client setup
├── utils.ts                    Shared utility functions
├── utils/exportTransactions.ts Transaction export helper
│
├── services/
│   ├── accounts.ts             Account API operations
│   ├── assistant.ts            AI assistant request logic
│   ├── budgets.ts              Budget API operations
│   ├── extractTransaction.ts   Receipt/voice transaction extraction
│   └── transactions.ts         Transaction API operations
│
├── query/
│   ├── client.ts               React Query client configuration
│   └── keys.ts                 React Query cache keys
│
└── schemas/
    ├── auth.ts                 Authentication validation schemas
    ├── onboarding.ts           Onboarding validation schemas
    └── transaction.ts          Transaction validation schemas
```

## State, constants, and types

- `src/store/userStore.ts` — Zustand state for user preferences and onboarding state.
- `src/constants/categories.ts` — transaction categories.
- `src/constants/theme.ts` — shared colors and gradients.
- `src/types/account.ts` — account types.
- `src/types/budget.ts` — budget types.
- `src/types/transaction.ts` — transaction types.
- `src/types/index.ts` — shared type exports.

## Supabase backend — `supabase/`

```text
supabase/
├── config.jsonc
├── README.md
└── functions/
    ├── _shared/                Shared Edge Function helpers
    │   ├── deno.d.ts
    │   ├── emailLayout.ts
    │   ├── resend.ts
    │   └── supabaseAdmin.ts
    ├── check-budget-alerts/
    │   └── index.ts            Budget alert Edge Function
    └── weekly-tips/
        └── index.ts            Weekly tips Edge Function
```

## Important commands

```bash
npx expo start          # Start the Expo development server
npx expo lint           # Run Expo/ESLint checks
npx tsc --noEmit        # Run TypeScript checking
npx expo-doctor         # Check Expo dependencies and configuration
```

## Where to make common changes

| Task | Edit here |
|---|---|
| Add a new screen | Add a `.tsx` file under `src/app/` |
| Add or change a tab | `src/app/(root)/(tabs)/_layout.tsx` |
| Change the home dashboard | `src/app/(root)/(tabs)/index.tsx` |
| Change assistant keyboard/input UI | `src/app/(root)/(tabs)/assistant.tsx` |
| Add reusable UI | `src/components/` |
| Add database/API logic | `src/lib/services/` |
| Add cached server data | `src/hooks/queries/` and `src/hooks/mutations/` |
| Change colors or gradients | `src/constants/theme.ts` and `tailwind.config.js` |
| Change Expo/native configuration | `app.json` |
| Change build profiles | `eas.json` |

