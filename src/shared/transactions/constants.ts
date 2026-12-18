import { TransactionAmountType } from 'src/shared/constants';
import type { Account } from 'src/shared/transactions/types';

export const TRANSACTION_CATEGORY_GROUPS = [
  { label: 'Расходы', type: TransactionAmountType.Expense },
  { label: 'Доходы', type: TransactionAmountType.Income },
] as const;

export const TRANSACTION_DATES = { Storage: 'YYYY-MM-DD', Display: 'DD.MM.YYYY' } as const;
export const KOPECKS_PER_RUBLE = 100;
export const DEFAULT_DEBIT_ACCOUNT_ID = 'debit';
export const ACCOUNTS = [
  { id: DEFAULT_DEBIT_ACCOUNT_ID, name: 'Дебетовая карта', type: 'debit' },
  { id: 'cash', name: 'Наличные', type: 'cash' },
  { id: 'tinkoff-credit-1', name: 'Тинькофф — кредитная карта №1', type: 'credit' },
  { id: 'tinkoff-credit-2', name: 'Тинькофф — кредитная карта №2', type: 'credit' },
  { id: 'ozon-credit', name: 'Ozon — кредитная карта', type: 'credit' },
] as const satisfies readonly Account[];

export const ACCOUNT_OPTIONS = ACCOUNTS.map(({ id, name }) => ({ value: id, label: name }));
