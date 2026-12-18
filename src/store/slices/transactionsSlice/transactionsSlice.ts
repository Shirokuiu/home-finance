import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import type { Transaction, TransactionInput } from 'src/shared/transactions/types';
import { INITIAL_TRANSACTIONS } from './constants';

export const transactionsSlice = createSlice({
  name: 'transactions',
  initialState: INITIAL_TRANSACTIONS,
  reducers: {
    transactionsAdded: {
      prepare: (inputs: readonly TransactionInput[]) => ({
        payload: inputs.map((input) => ({ ...input, id: nanoid() })),
      }),
      reducer: (state, { payload }: PayloadAction<Transaction[]>) => [...payload, ...state],
    },
    transactionUpdated: (state, { payload }: PayloadAction<Transaction>) => {
      const index = state.findIndex(({ id }) => id === payload.id);

      if (index >= 0) {
        state[index] = payload;
      }
    },
    transactionRemovalChanged: (
      state,
      { payload }: PayloadAction<{ id: string; removed: boolean }>,
    ) => {
      const transaction = state.find(({ id }) => id === payload.id);

      if (transaction) {
        transaction.removed = payload.removed;
      }
    },
  },
});
