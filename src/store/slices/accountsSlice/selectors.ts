import { ACCOUNT_TYPES } from 'src/shared/accounts/constants';
import { createSelector } from '@reduxjs/toolkit';
import { getAccountLabel } from 'src/shared/accounts/helpers';
import type { AccountOption } from 'src/shared/accounts/types';
import type { State } from 'src/store/types/state';

export const selectAccounts = (state: State) => state.accounts;
export const selectAccountOptions = createSelector(
  [selectAccounts],
  (accounts): AccountOption[] => [
    ...accounts.map((account) => ({
      value: account.id,
      label: `${getAccountLabel(account)} — ${ACCOUNT_TYPES[account.type]}`,
      type: account.type,
    })),
    { value: 'cash', label: 'Наличные', type: 'cash' },
  ],
);
