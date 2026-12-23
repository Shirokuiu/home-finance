import { type SelectProps } from 'antd';

export const PageRoutes = {
  Index: '/',
  Transactions: '/transactions',
  Categories: '/categories',
  Accounts: '/accounts',
  Planning: '/planning',
} as const;

export const TransactionAmountType = {
  Income: 'INCOME',
  Expense: 'EXPENSE',
  Credit: 'CREDIT',
} as const;

export const MONTH_END_PAYMENT_OPTION = {
  label: 'Последний день месяца',
  value: 'month-end',
} as const;

export const PeriodOptionsValues = {
  CurrentYear: 'PERIOD_CURRENT_YEAR',
  '7Days': 'PERIOD_7DAYS',
  Month: 'PERIOD_MONTH',
  '3Month': 'PERIOD_3MONTH',
  '6Month': 'PERIOD_6MONTH',
  Year: 'PERIOD_YEAR',
  All: 'PERIOD_ALL',
} as const;

export const DEFAULT_PERIOD_OPTIONS: SelectProps['options'] = [
  {
    label: 'С начала года',
    value: PeriodOptionsValues.CurrentYear,
  },
  {
    label: 'За последние 7 дней',
    value: PeriodOptionsValues['7Days'],
  },
  {
    label: 'За последний месяц',
    value: PeriodOptionsValues.Month,
  },
  {
    label: 'За последние 3 месяца',
    value: PeriodOptionsValues['3Month'],
  },
  {
    label: 'За последние пол года',
    value: PeriodOptionsValues['6Month'],
  },
  {
    label: 'За последний год',
    value: PeriodOptionsValues.Year,
  },
  {
    label: 'За все время',
    value: PeriodOptionsValues.All,
  },
] as const;
