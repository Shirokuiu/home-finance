import type { Account } from './types';

export const ACCOUNT_TYPES = {
  DEBIT_CARD: 'Дебетовая карта',
  CREDIT_CARD: 'Кредитная карта',
  SAVINGS_ACCOUNT: 'Накопительный счёт',
} as const satisfies Record<Account['type'], string>;

export const ACCOUNT_GROUPS = [
  { label: 'Дебетовые карты', value: 'DEBIT_CARD' },
  { label: 'Кредитные карты', value: 'CREDIT_CARD' },
  { label: 'Накопительные счета', value: 'SAVINGS_ACCOUNT' },
] as const satisfies { label: string; value: Account['type'] }[];
