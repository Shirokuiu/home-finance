import { combineReducers } from '@reduxjs/toolkit';

import { accountsSlice } from 'src/store/slices/accountsSlice/accountsSlice';
import { api } from 'src/services/api';
import { SliceNameSpace } from 'src/store/constants';
import { categoriesSlice } from 'src/store/slices/categoriesSlice/categoriesSlice';
import { mainPageSlice } from 'src/store/slices/mainPageSlice/mainPageSlice';
import { transactionsSlice } from 'src/store/slices/transactionsSlice/transactionsSlice';

export const rootReducer = combineReducers({
  [accountsSlice.name]: accountsSlice.reducer,
  [api.reducerPath]: api.reducer,
  [SliceNameSpace.MainPage]: mainPageSlice.reducer,
  [categoriesSlice.name]: categoriesSlice.reducer,
  [transactionsSlice.name]: transactionsSlice.reducer,
});
