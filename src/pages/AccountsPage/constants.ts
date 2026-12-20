import type { AccountType } from 'src/shared/transactions/types';

export const ALL_ACCOUNT_TYPES = 'all';

export const ACCOUNT_TYPE_OPTIONS = [
  { label: 'Все', value: ALL_ACCOUNT_TYPES },
  { label: 'Дебетовые счета', value: 'debit' },
  { label: 'Кредитные счета', value: 'credit' },
  { label: 'Наличные', value: 'cash' },
] as const satisfies { label: string; value: AccountType | typeof ALL_ACCOUNT_TYPES }[];
