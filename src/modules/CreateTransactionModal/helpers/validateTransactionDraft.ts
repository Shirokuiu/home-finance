import type {
  SingleTransactionDraft,
  TransactionDraftErrors,
  TransactionDraftValidation,
} from 'src/modules/CreateTransactionModal/types';
import { TransactionAmountType } from 'src/shared/constants';
import type { AccountOption } from 'src/shared/accounts/types';

import { parseTransactionAmount, parseTransactionDate } from 'src/shared/transactions/helpers';
import type { EntryCategory } from 'src/shared/transactions/types';

export const validateTransactionDraft = ({
  accounts,
  draft,
  categories,
}: {
  accounts: readonly AccountOption[];
  draft: SingleTransactionDraft;
  categories: readonly EntryCategory[];
}): TransactionDraftValidation => {
  const category = categories.find(({ id }) => id === draft.categoryId);
  const account = accounts.find(({ value }) => value === draft.accountId);
  const amountKopecks = parseTransactionAmount(draft.amount);
  const validDate = parseTransactionDate({ date: draft.date }).isValid();
  const incompatibleAccount =
    account?.type === 'CREDIT_CARD' && category?.type === TransactionAmountType.Income;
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
      accountId: account.value,
      type: category.type,
      amountKopecks,
      date: draft.date,
      description: draft.description.trim() || undefined,
    },
  };
};
