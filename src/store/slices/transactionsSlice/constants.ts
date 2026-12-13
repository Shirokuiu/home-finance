import { TransactionAmountType } from 'src/shared/constants';
import type { Transaction } from 'src/shared/transactions/types';

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'example-income',
    categoryId: 'salary',
    accountId: 'debit',
    type: TransactionAmountType.Income,
    amountKopecks: 129900,
    date: '2023-01-12',
    description: 'Описание',
  },
  {
    id: 'example-expense',
    categoryId: 'groceries',
    accountId: 'debit',
    type: TransactionAmountType.Expense,
    amountKopecks: 129900,
    date: '2023-01-11',
    description: 'Описание 2',
  },
];
