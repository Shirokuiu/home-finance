import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Account } from 'src/shared/accounts/types';
import { INITIAL_ACCOUNTS } from './constants';

export const accountsSlice = createSlice({
  name: 'accounts',
  initialState: (): Account[] => [...INITIAL_ACCOUNTS],
  reducers: {
    accountSaved(state, { payload }: PayloadAction<Account>) {
      const index = state.findIndex(({ id }) => id === payload.id);
      if (index < 0) {
        state.push(payload);
        return;
      }
      if (state[index].type === payload.type) {
        state[index] = payload;
      }
    },
  },
});
