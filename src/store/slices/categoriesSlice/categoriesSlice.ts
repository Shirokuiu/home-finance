import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import type { CategoryValues } from 'src/modules/CategoryFormModule/types';
import { INITIAL_CATEGORIES } from 'src/store/slices/categoriesSlice/constants';

export const categoriesSlice = createSlice({
  name: 'categories',
  initialState: INITIAL_CATEGORIES,
  reducers: {
    categoryCreated: {
      prepare: (values: CategoryValues) => ({ payload: { id: nanoid(), values, amount: 0 } }),
      reducer: (state, { payload }: PayloadAction<(typeof INITIAL_CATEGORIES)[number]>) => {
        state.push(payload);
      },
    },
    categoryUpdated: (
      state,
      { payload }: PayloadAction<{ id: string; values: CategoryValues }>,
    ) => {
      const index = state.findIndex(({ id }) => id === payload.id);

      if (index >= 0 && state[index].values.type === payload.values.type) {
        state[index] = { ...state[index], values: payload.values };
      }
    },
  },
});
