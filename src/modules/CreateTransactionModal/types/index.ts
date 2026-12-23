import type { getTransactionAccountOptions } from 'src/shared/transactions/helpers';
import type { AccountOption } from 'src/shared/accounts/types';
import type { ComponentRef, Ref } from 'react';
import type { InputNumber } from 'antd';
import type { useTransactionForm } from 'src/modules/CreateTransactionModal/hooks/useTransactionForm';
import type { useBulkTransactionDraft } from 'src/modules/CreateTransactionModal/hooks/useBulkTransactionDraft';
import type {
  EntryCategory,
  EntryTransactionType,
  TransactionInput,
} from 'src/shared/transactions/types';

export type TransactionAmountInputRef = ComponentRef<typeof InputNumber>;
export type TransactionFormMode = 'single' | 'bulk' | 'transfer';
export type TransactionFormDraft = {
  categoryId?: string;
  amount: string;
  date: string;
  description: string;
};
export type SingleTransactionDraft = TransactionFormDraft & { accountId?: string };
export type BulkTransactionRow = SingleTransactionDraft & { key: string };
export type TransactionDraftErrors = Partial<Record<keyof SingleTransactionDraft, string>>;

export type TransactionDraftValidation =
  | { errors: TransactionDraftErrors; transaction?: undefined }
  | { errors: TransactionDraftErrors; transaction: TransactionInput };

export type TransactionEditorProps = {
  id?: string;
  label?: string;
  error?: boolean;
  describedBy?: string;
};

export type TransactionAmountInputProps = TransactionEditorProps & {
  value: string;
  onChange: (value: string) => void;
  type?: EntryTransactionType;
  inputRef?: Ref<TransactionAmountInputRef>;
};

export type TransactionDateInputProps = TransactionEditorProps & {
  value: string;
  onChange: (value: string) => void;
  onOpenChange?: (open: boolean) => void;
};

export type SingleTransactionFormProps = {
  accounts: AccountOption[];
  categories: readonly EntryCategory[];
  draft: SingleTransactionDraft;
  errors: TransactionDraftErrors;
  onChange: (changes: Partial<SingleTransactionDraft>) => void;
  onPopupChange: (open: boolean) => void;
  amountRef: Ref<TransactionAmountInputRef>;
};

export type BulkTransactionsTableProps = {
  accountGroups: ReturnType<typeof getTransactionAccountOptions>;
  categories: readonly EntryCategory[];
  rows: BulkTransactionRow[];
  rowErrors: ReadonlyMap<string, TransactionDraftErrors>;
  onChange: (args: { key: string; changes: Partial<SingleTransactionDraft> }) => void;
  onRemove: (key: string) => void;
  onPopupChange: (open: boolean) => void;
};

export type TransactionFormSessionProps = Readonly<{
  accounts: AccountOption[];
  categories: readonly EntryCategory[];
  onSave: (transactions: readonly TransactionInput[]) => void | Promise<void>;
}>;

export type CreateTransactionModalModuleProps = Pick<TransactionFormSessionProps, 'categories'> & {
  form: ReturnType<typeof useTransactionForm>;
};

export type BulkTransactionFormProps = {
  accounts: AccountOption[];
  categories: readonly EntryCategory[];
  bulk: ReturnType<typeof useBulkTransactionDraft>;
  onPopupChange: (open: boolean) => void;
};

export type BulkTransactionsSummaryProps = {
  accounts: AccountOption[];
  ready: readonly TransactionInput[];
};

export type CreateTransactionModalFooterProps = {
  mode: TransactionFormMode;
  count: number;
  saving: boolean;
  onCancel: () => void;
  onSave: () => void;
  onSaveAndAdd: () => void;
};
