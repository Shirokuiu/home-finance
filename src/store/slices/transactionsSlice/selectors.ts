import { createSelector } from '@reduxjs/toolkit';
import type { TransactionDataType } from 'src/shared/components/AppTable/types';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import { formatTransactionAmount, parseTransactionDate } from 'src/shared/transactions/helpers';
import { selectEntryCategories } from 'src/store/slices/categoriesSlice/selectors';
import type { State } from 'src/store/types/state';

export const selectTransactions = (state: State) => state.transactions;

export const selectTransactionTableRows = createSelector(
  [selectTransactions, selectEntryCategories],
  (transactions, categories): TransactionDataType[] => {
    const names = new Map(categories.map(({ id, name }) => [id, name]));

    return transactions.map(({ id, categoryId, description, amountKopecks, type, date }) => ({
      key: id,
      categoryId,
      category: names.get(categoryId) ?? 'Без категории',
      description: description ?? '',
      amount: { type, value: formatTransactionAmount(amountKopecks) },
      date: parseTransactionDate({ date }).format(TRANSACTION_DATES.Display),
    }));
  },
);
