import { selectAccountOptions } from 'src/store/slices/accountsSlice/selectors';
import { TRANSFER_FILTER } from 'src/shared/planning/constants';
import { createSelector } from '@reduxjs/toolkit';
import type { TransactionDataType } from 'src/shared/components/AppTable/types';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import { formatTransactionAmount, parseTransactionDate } from 'src/shared/transactions/helpers';
import { selectEntryCategories } from 'src/store/slices/categoriesSlice/selectors';
import type { State } from 'src/store/types/state';

export const selectTransactions = (state: State) => state.transactions;

export const selectTransactionTableRows = createSelector(
  [
    selectTransactions,
    selectEntryCategories,
    selectAccountOptions,
    (state: State) => state.planning.transfers,
  ],
  (transactions, categories, accounts, transfers): TransactionDataType[] => {
    const names = new Map(categories.map(({ id, name }) => [id, name]));

    const labels = new Map(accounts.map((item) => [item.value, item.label]));
    const transferRows: TransactionDataType[] = transfers.map((transfer) => ({
      key: transfer.id,
      categoryId: TRANSFER_FILTER,
      transfer,
      category: 'Перевод между счетами',
      description: transfer.description ?? '',
      amount: { type: 'TRANSFER', value: formatTransactionAmount(transfer.amountKopecks) },
      date: parseTransactionDate({ date: transfer.date }).format(TRANSACTION_DATES.Display),
      route: `${labels.get(transfer.from)} → ${labels.get(transfer.to)}`,
    }));
    return [
      ...transferRows,
      ...transactions.map(({ id, categoryId, description, amountKopecks, type, date }) => ({
        key: id,
        categoryId,
        category: names.get(categoryId) ?? 'Без категории',
        description: description ?? '',
        amount: { type, value: formatTransactionAmount(amountKopecks) },
        date: parseTransactionDate({ date }).format(TRANSACTION_DATES.Display),
      })),
    ];
  },
);
