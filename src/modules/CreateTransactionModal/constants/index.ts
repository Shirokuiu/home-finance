import type { TransactionFormMode } from 'src/modules/CreateTransactionModal/types';

export const TRANSACTION_FORM_DEFAULT_MODE = 'bulk';

export const TRANSACTION_FORM_MODES = [
  { label: 'Массовое добавление', value: 'bulk' },
  { label: 'Одна транзакция', value: 'single' },
  { label: 'Перевод', value: 'transfer' },
] as const satisfies { label: string; value: TransactionFormMode }[];

export const TRANSACTION_FORM_WIDTHS = { single: 520, transfer: 600, bulk: 1150 } as const;

export const BULK_TABLE_SCROLL = { x: 1080, y: 'min(36svh, 420px)' } as const;

export const TRANSACTION_COUNT_WORD = {
  zero: 'транзакций',
  one: 'транзакция',
  two: 'транзакции',
  few: 'транзакции',
  many: 'транзакций',
  other: 'транзакций',
} as const satisfies Record<Intl.LDMLPluralRule, string>;
