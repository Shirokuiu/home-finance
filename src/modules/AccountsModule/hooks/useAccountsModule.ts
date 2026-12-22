import { ACCOUNT_GROUPS } from 'src/shared/accounts/constants';
import { useAppDispatch, useAppSelector } from 'src/shared/hooks';
import { selectAccounts } from 'src/store/slices/accountsSlice/selectors';
import { accountsSlice } from 'src/store/slices/accountsSlice/accountsSlice';
import type { Account } from 'src/shared/accounts/types';
import type { AccountFormSession } from 'src/modules/AccountFormModule/types';
import { useState } from 'react';
import { useMultiSelectWithAll } from 'src/shared/components/AppMultiSelectWithAll/hooks';
import { ACCOUNT_TYPE_OPTIONS, ALL_ACCOUNT_TYPES } from 'src/modules/AccountsModule/constants';

export const useAccountsModule = () => {
  const dispatch = useAppDispatch();
  const accounts = useAppSelector(selectAccounts);
  const [session, setSession] = useState<AccountFormSession>();
  const [search, setSearch] = useState('');
  const filter = useMultiSelectWithAll<string>({
    allValue: ALL_ACCOUNT_TYPES,
    defaultValues: [ALL_ACCOUNT_TYPES],
    options: [...ACCOUNT_TYPE_OPTIONS],
  });
  const query = search.trim().toLowerCase();
  const closeForm = () => setSession(undefined);
  const openCreateForm = () => setSession({ mode: 'create' });
  const openEditForm = (account: Account) => setSession({ mode: 'edit', account });
  const saveAccount = (account: Account) => {
    dispatch(accountsSlice.actions.accountSaved(account));
    const matchesSearch = account.name.toLowerCase().includes(query);
    const matchesType =
      filter.selectedValues.includes(ALL_ACCOUNT_TYPES) ||
      filter.selectedValues.includes(account.type);
    if (!matchesSearch) setSearch('');
    if (!matchesType) filter.handleChange([]);
    closeForm();
  };
  const groups = ACCOUNT_GROUPS.filter(
    ({ value }) =>
      filter.selectedValues.includes(ALL_ACCOUNT_TYPES) || filter.selectedValues.includes(value),
  )
    .map((group) => ({
      ...group,
      cards: accounts.filter(
        (account) => account.type === group.value && account.name.toLowerCase().includes(query),
      ),
    }))
    .filter(({ cards }) => cards.length > 0);

  return {
    ...filter,
    groups,
    search,
    setSearch,
    session,
    closeForm,
    openCreateForm,
    openEditForm,
    saveAccount,
  };
};
