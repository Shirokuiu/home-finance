import { useState } from 'react';
import { useMultiSelectWithAll } from 'src/shared/components/AppMultiSelectWithAll/hooks';
import {
  ACCOUNTS,
  ACCOUNT_GROUPS,
  ACCOUNT_TYPE_OPTIONS,
  ALL_ACCOUNT_TYPES,
} from 'src/modules/AccountsModule/constants';

export const useAccountsModule = () => {
  const [search, setSearch] = useState('');
  const filter = useMultiSelectWithAll<string>({
    allValue: ALL_ACCOUNT_TYPES,
    defaultValues: [ALL_ACCOUNT_TYPES],
    options: [...ACCOUNT_TYPE_OPTIONS],
  });
  const query = search.trim().toLowerCase();
  const groups = ACCOUNT_GROUPS.filter(
    ({ value }) =>
      filter.selectedValues.includes(ALL_ACCOUNT_TYPES) || filter.selectedValues.includes(value),
  )
    .map((group) => ({
      ...group,
      cards: ACCOUNTS.filter(
        (account) => account.type === group.value && account.name.toLowerCase().includes(query),
      ),
    }))
    .filter(({ cards }) => cards.length > 0);

  return { ...filter, groups, setSearch };
};
