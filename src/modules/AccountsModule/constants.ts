import type { Account } from 'src/modules/AccountCard/types/types';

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
export const ACCOUNTS = [
  { id: 1, type: 'DEBIT_CARD', name: 'Т-Банк', balance: 85420, income: 120000, expenses: 34580 },
  { id: 2, type: 'DEBIT_CARD', name: 'Сбербанк', balance: 24500, income: 50000, expenses: 25500 },
  { id: 10, type: 'DEBIT_CARD', name: 'Т-Банк', balance: 85420, income: 120000, expenses: 34580 },
  { id: 3, type: 'CREDIT_CARD', name: 'Т-Банк', creditLimit: 300000, debt: 0 },
  { id: 4, type: 'CREDIT_CARD', name: 'Ozon Банк', creditLimit: 150000, debt: 35000 },
  {
    id: 5,
    type: 'SAVINGS_ACCOUNT',
    name: 'Т-Банк — Копилка',
    balance: 250000,
    rate: 12,
    interest: 15000,
  },
  { id: 6, type: 'SAVINGS_ACCOUNT', name: 'Ozon Банк', balance: 150000, rate: 14, interest: 8500 },
] as const satisfies Account[];
