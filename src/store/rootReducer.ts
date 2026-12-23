import { combineReducers } from '@reduxjs/toolkit';

import { api } from 'src/services/api';
import { SliceNameSpace } from 'src/store/constants';
import { accountsSlice } from 'src/store/slices/accountsSlice/accountsSlice';
import { withTransactionBalances } from 'src/store/slices/accountsSlice/withTransactionBalances';
import { categoriesSlice } from 'src/store/slices/categoriesSlice/categoriesSlice';
import { mainPageSlice } from 'src/store/slices/mainPageSlice/mainPageSlice';
import { planningSlice } from 'src/store/slices/planningSlice/planningSlice';
import { withPlanning } from 'src/store/slices/planningSlice/withPlanning';
import { transactionsSlice } from 'src/store/slices/transactionsSlice/transactionsSlice';

const combined = combineReducers({
  [planningSlice.name]: planningSlice.reducer,
  [accountsSlice.name]: accountsSlice.reducer,
  [api.reducerPath]: api.reducer,
  [SliceNameSpace.MainPage]: mainPageSlice.reducer,
  [categoriesSlice.name]: categoriesSlice.reducer,
  [transactionsSlice.name]: transactionsSlice.reducer,
});

export type StoreReducer = typeof combined;

export const rootReducer = withPlanning(withTransactionBalances(combined));
