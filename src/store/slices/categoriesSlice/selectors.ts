import { createSelector } from '@reduxjs/toolkit';
import { TransactionAmountType } from 'src/shared/constants';
import type { EntryCategory } from 'src/shared/transactions/types';
import type { State } from 'src/store/types/state';

export const selectEntryCategories = createSelector(
  [(state: State) => state.categories],
  (categories): EntryCategory[] =>
    categories.flatMap(({ id, values: { name, type } }) => {
      if (type === TransactionAmountType.Credit) {
        return [];
      }

      return [{ id, name, type }];
    }),
);
