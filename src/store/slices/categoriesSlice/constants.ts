import type { CategoryRecord } from 'src/modules/CategoryFormModule/types';
import { TransactionAmountType } from 'src/shared/constants';

export const INITIAL_CATEGORIES: CategoryRecord[] = [
  {
    id: 'home',
    values: {
      name: 'Дом',
      type: TransactionAmountType.Expense,
      planning: { strategy: 'target', amount: 4500000, carryPositive: true, carryNegative: true },
      budget: { limit: 45000, period: 'month' },
    },
    amount: 18000,
    transactionCount: 40,
  },
  {
    id: 'groceries',
    values: {
      name: 'Продукты',
      type: TransactionAmountType.Expense,
      planning: { strategy: 'target', amount: 3000000, carryPositive: true, carryNegative: true },
      budget: { limit: 30000, period: 'month' },
    },
    amount: 24000,
    transactionCount: 52,
  },
  {
    id: 'transport',
    values: {
      name: 'Транспорт',
      type: TransactionAmountType.Expense,
      planning: { strategy: 'target', amount: 1000000, carryPositive: true, carryNegative: true },
      budget: { limit: 10000, period: 'month' },
    },
    amount: 12500,
    transactionCount: 25,
  },
  {
    id: 'health',
    values: {
      name: 'Здоровье',
      type: TransactionAmountType.Expense,
      planning: { strategy: 'target', amount: 500000, carryPositive: true, carryNegative: true },
    },
    amount: 0,
  },
  {
    id: 'holiday',
    values: {
      name: 'Отпуск',
      type: TransactionAmountType.Expense,
      planning: { strategy: 'fixed', amount: 1000000, carryPositive: true, carryNegative: true },
    },
    amount: 0,
  },
  {
    id: 'clothes',
    values: {
      name: 'Одежда',
      type: TransactionAmountType.Expense,
      planning: { strategy: 'fixed', amount: 500000, carryPositive: true, carryNegative: true },
    },
    amount: 0,
  },
  {
    id: 'salary',
    values: {
      name: 'Зарплата',
      type: TransactionAmountType.Income,
      monthlyIncome: 120000,
      schedule: { advanceDay: 25, settlementDay: 10 },
    },
    amount: 0,
  },
  {
    id: 'consumer-loan',
    values: {
      name: 'Потребительский кредит',
      type: TransactionAmountType.Credit,
      principal: 200000,
      repaidPrincipal: 80000,
      monthlyPayment: 12500,
      paymentDay: 25,
    },
    amount: 0,
  },
];
