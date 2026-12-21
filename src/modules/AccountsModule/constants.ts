import type { Account } from 'src/shared/accounts/types';

export const ALL_ACCOUNT_TYPES = 'all';
export const ACCOUNT_GROUPS = [
  { label: 'Дебетовые карты', value: 'DEBIT_CARD' },
  { label: 'Кредитные карты', value: 'CREDIT_CARD' },
  { label: 'Накопительные счета', value: 'SAVINGS_ACCOUNT' },
] as const satisfies { label: string; value: Account['type'] }[];

export const ACCOUNT_TYPE_OPTIONS = [
  { label: 'Все', value: ALL_ACCOUNT_TYPES },
  ...ACCOUNT_GROUPS,
] as const;
