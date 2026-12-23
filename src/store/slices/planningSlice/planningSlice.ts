import dayjs from 'dayjs';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  Amounts,
  BudgetAllocation,
  PaymentObligation,
  Transfer,
  FinancialPeriod,
} from 'src/shared/planning/types';
import { INITIAL_PLANNING } from './constants';

export const planningSlice = createSlice({
  name: 'planning',
  initialState: INITIAL_PLANNING,
  reducers: {
    planSaved(state, { payload }: PayloadAction<{ period: FinancialPeriod; amounts: Amounts }>) {
      state.plans[payload.period] = payload.amounts;
    },
    allocated: {
      prepare: (payload: BudgetAllocation[]) => ({
        payload,
        meta: { today: dayjs().format(TRANSACTION_DATES.Storage) },
      }),
      reducer(state, { payload }: PayloadAction<BudgetAllocation[]>) {
        state.allocations.push(...payload);
      },
    },
    obligationSaved(state, { payload }: PayloadAction<PaymentObligation>) {
      const index = state.obligations.findIndex((item) => item.id === payload.id);
      if (index < 0) {
        state.obligations.push(payload);
        return;
      }
      state.obligations[index] = payload;
    },
    obligationDeleted(state, { payload }: PayloadAction<string>) {
      state.obligations = state.obligations.filter((item) => item.id !== payload);
      for (const transfer of state.transfers) {
        if (transfer.obligationId === payload) delete transfer.obligationId;
      }
    },
    transferSaved(state, { payload }: PayloadAction<Transfer>) {
      const index = state.transfers.findIndex((item) => item.id === payload.id);
      if (index < 0) {
        state.transfers.unshift(payload);
        return;
      }
      state.transfers[index] = payload;
    },
    transferDeleted(state, { payload }: PayloadAction<string>) {
      state.transfers = state.transfers.filter((item) => item.id !== payload);
    },
  },
});
