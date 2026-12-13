import type { TransactionFormDraft } from 'src/modules/CreateTransactionModal/types';

export const isTransactionDraftEmpty = ({
  categoryId,
  amount,
  description,
}: TransactionFormDraft) => !categoryId && !amount.trim() && !description.trim();
