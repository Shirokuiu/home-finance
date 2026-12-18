import type { TransactionFormMode } from 'src/modules/CreateTransactionModal/types';
import { TransactionAmountType } from 'src/shared/constants';

export const TRANSACTION_FORM_DEFAULT_MODE = 'bulk';

export const TRANSACTION_FORM_MODES = [
  { label: 'Массовое добавление', value: 'bulk' },
  { label: 'Одна транзакция', value: 'single' },
] as const satisfies { label: string; value: TransactionFormMode }[];

export const TRANSACTION_FORM_WIDTHS = { single: 520, bulk: 1150 } as const;

export const TRANSACTION_TYPE_LABELS = {
  [TransactionAmountType.Expense]: 'Расход',
  [TransactionAmountType.Income]: 'Доход',
} as const;

export const BULK_TABLE_SCROLL = { x: 1080, y: 'min(36svh, 420px)' } as const;

export const TRANSACTION_COUNT_WORD = {
  zero: 'транзакций',
  one: 'транзакция',
  two: 'транзакции',
  few: 'транзакции',
  many: 'транзакций',
  other: 'транзакций',
} as const satisfies Record<Intl.LDMLPluralRule, string>;
