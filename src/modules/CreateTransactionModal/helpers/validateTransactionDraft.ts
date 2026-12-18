import type {
  SingleTransactionDraft,
  TransactionDraftErrors,
  TransactionDraftValidation,
} from 'src/modules/CreateTransactionModal/types';
import { TransactionAmountType } from 'src/shared/constants';
import { ACCOUNTS } from 'src/shared/transactions/constants';
import { parseTransactionAmount, parseTransactionDate } from 'src/shared/transactions/helpers';
import type { EntryCategory } from 'src/shared/transactions/types';

export const validateTransactionDraft = ({
  draft,
  categories,
}: {
  draft: SingleTransactionDraft;
  categories: readonly EntryCategory[];
}): TransactionDraftValidation => {
  const category = categories.find(({ id }) => id === draft.categoryId);
  const account = ACCOUNTS.find(({ id }) => id === draft.accountId);
  const amountKopecks = parseTransactionAmount(draft.amount);
  const validDate = parseTransactionDate({ date: draft.date }).isValid();
  const incompatibleAccount =
    account?.type === 'credit' && category?.type === TransactionAmountType.Income;
  const errors: TransactionDraftErrors = {};

  if (!category) {
    errors.categoryId = 'Выберите категорию';
  }

  if (!account) {
    errors.accountId = 'Выберите счёт';
  }

  if (incompatibleAccount) {
    errors.accountId = 'Доход нельзя зачислить на кредитный счёт';
  }

  if (amountKopecks === undefined) {
    errors.amount = draft.amount.trim()
      ? 'Введите положительную сумму с точностью до копеек'
      : 'Введите сумму';
  }

  if (!validDate) {
    errors.date = 'Укажите корректную дату';
  }

  if (!category || !account || incompatibleAccount || amountKopecks === undefined || !validDate) {
    return { errors };
  }

  return {
    errors,
    transaction: {
      categoryId: category.id,
      accountId: account.id,
      type: category.type,
      amountKopecks,
      date: draft.date,
      description: draft.description.trim() || undefined,
    },
  };
};
