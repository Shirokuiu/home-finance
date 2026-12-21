import { TransactionAmountType } from 'src/shared/constants';

export const TRANSACTION_CATEGORY_GROUPS = [
  { label: 'Расходы', type: TransactionAmountType.Expense },
  { label: 'Доходы', type: TransactionAmountType.Income },
] as const;

export const TRANSACTION_DATES = { Storage: 'YYYY-MM-DD', Display: 'DD.MM.YYYY' } as const;
export const KOPECKS_PER_RUBLE = 100;
export const DEFAULT_DEBIT_ACCOUNT_ID = 'debit';
