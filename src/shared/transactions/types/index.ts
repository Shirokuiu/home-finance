import type { TransactionAmountType } from 'src/shared/constants';

export type AccountType = 'debit' | 'credit' | 'cash';
export type Account = Readonly<{ id: string; name: string; type: AccountType }>;

export type EntryTransactionType =
  | typeof TransactionAmountType.Expense
  | typeof TransactionAmountType.Income;
export type TransactionType = EntryTransactionType | 'TRANSFER';

export type TransactionInput = Readonly<{
  categoryId: string;
  accountId: string;
  type: EntryTransactionType;
  amountKopecks: number;
  date: string;
  description?: string;
}>;

export type Transaction = TransactionInput & Readonly<{ id: string; removed?: boolean }>;

export type EntryCategory = Readonly<{ id: string; name: string; type: EntryTransactionType }>;

export type TransactionCategorySelectProps = Readonly<{
  categories: readonly EntryCategory[];
  value?: string;
  onChange: (value: string | undefined) => void;
  id?: string;
  label?: string;
  className?: string;
  error?: boolean;
  describedBy?: string;
  disabled?: boolean;
  disableOpenOnArrowDown?: boolean;
  onOpenChange?: (open: boolean) => void;
}>;

export type TransactionRowRemoveButtonProps = Readonly<{
  disabled?: boolean;
  removed?: boolean;
  onClick: () => void;
}>;
