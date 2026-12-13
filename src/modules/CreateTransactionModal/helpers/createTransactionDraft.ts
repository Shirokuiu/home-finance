import type { TransactionFormDraft } from 'src/modules/CreateTransactionModal/types';

export const createTransactionDraft = (date: string): TransactionFormDraft => ({
  amount: '',
  description: '',
  date,
});
