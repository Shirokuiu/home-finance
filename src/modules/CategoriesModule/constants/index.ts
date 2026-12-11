import { type SelectProps } from 'antd';
import type { CategoryCardModuleProps } from 'src/modules/CategoryCard/types/types';
import { TransactionAmountType } from 'src/shared/constants';

export const CATEGORY_TRANSACTION_AMOUNT_TYPE_ALL = 'ALL';

export const CATEGORY_GROUPS = [
  { type: TransactionAmountType.Expense, title: 'Расходы' },
  { type: TransactionAmountType.Income, title: 'Доходы' },
  { type: TransactionAmountType.Credit, title: 'Кредиты' },
] as const;

export const EXAMPLE_CATEGORY_CARDS: readonly CategoryCardModuleProps[] = [
  {
    name: 'Дом',
    type: TransactionAmountType.Expense,
    amount: 18000,
    targetAmount: 45000,
    transactionCount: 40,
  },
  {
    name: 'Продукты',
    type: TransactionAmountType.Expense,
    amount: 24000,
    targetAmount: 30000,
    transactionCount: 52,
  },
  {
    name: 'Транспорт',
    type: TransactionAmountType.Expense,
    amount: 12500,
    targetAmount: 10000,
    transactionCount: 25,
  },
  {
    name: 'Зарплата',
    type: TransactionAmountType.Income,
    amount: 0,
    targetAmount: 120000,
    incomePayments: [
      { label: 'Аванс', date: '2026-12-25' },
      { label: 'Расчёт', date: '2027-01-10' },
    ],
  },
  {
    name: 'Потребительский кредит',
    type: TransactionAmountType.Credit,
    amount: 80000,
    targetAmount: 200000,
    nextPayment: { amount: 12500, date: '2026-12-25' },
  },
] as const;

export const TRANSACTION_TYPE_OPTIONS: SelectProps['options'] = [
  {
    label: 'Все',
    value: CATEGORY_TRANSACTION_AMOUNT_TYPE_ALL,
  },
  {
    label: 'Доход',
    value: TransactionAmountType.Income,
  },
  {
    label: 'Расход',
    value: TransactionAmountType.Expense,
  },
  {
    label: 'Кредит',
    value: TransactionAmountType.Credit,
  },
] as const;
