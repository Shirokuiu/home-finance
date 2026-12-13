import { TRANSACTION_CATEGORY_GROUPS } from 'src/shared/transactions/constants';
import type { EntryCategory } from 'src/shared/transactions/types';

export const getTransactionCategoryOptions = (categories: readonly EntryCategory[]) =>
  TRANSACTION_CATEGORY_GROUPS.map(({ type, label }) => ({
    label,
    options: categories
      .filter((category) => category.type === type)
      .map(({ id, name }) => ({ value: id, label: name, type })),
  })).filter((group) => group.options.length > 0);
