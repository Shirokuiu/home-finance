import type { Account } from './types';

export const ACCOUNT_TYPES = {
  DEBIT_CARD: 'Дебетовая карта',
  CREDIT_CARD: 'Кредитная карта',
  SAVINGS_ACCOUNT: 'Накопительный счёт',
} as const satisfies Record<Account['type'], string>;
