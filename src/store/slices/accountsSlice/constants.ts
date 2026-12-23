import type { Account } from 'src/shared/accounts/types';

export const INITIAL_ACCOUNTS = [
  {
    id: 'debit',
    type: 'DEBIT_CARD',
    name: 'Т-Банк',
    balance: 85420,
    income: 120000,
    expenses: 34580,
  },
  {
    id: 'sber',
    type: 'DEBIT_CARD',
    name: 'Сбербанк',
    balance: 24500,
    income: 50000,
    expenses: 25500,
  },
  {
    id: 'tbank-secondary',
    lastFour: '0042',
    type: 'DEBIT_CARD',
    name: 'Т-Банк',
    balance: 85420,
    income: 120000,
    expenses: 34580,
  },
  {
    id: 'tinkoff-credit-1',
    type: 'CREDIT_CARD',
    name: 'Т-Банк Platinum',
    creditLimit: 300000,
    debt: 35000,
  },
  { id: 'ozon-credit', type: 'CREDIT_CARD', name: 'Ozon Банк', creditLimit: 150000, debt: 35000 },
  {
    id: 'tbank-savings',
    type: 'SAVINGS_ACCOUNT',
    name: 'Т-Банк — Копилка',
    balance: 250000,
    rate: 12,
    interest: 15000,
  },
  {
    id: 'ozon-savings',
    type: 'SAVINGS_ACCOUNT',
    name: 'Ozon Банк',
    balance: 150000,
    rate: 14,
    interest: 8500,
  },
] as const satisfies Account[];
