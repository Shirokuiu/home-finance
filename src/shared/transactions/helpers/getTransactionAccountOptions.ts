import { ACCOUNT_GROUPS } from 'src/shared/accounts/constants';
import type { AccountOption } from 'src/shared/accounts/types';

export const getTransactionAccountOptions = (accounts: readonly AccountOption[]) =>
  ACCOUNT_GROUPS.map(({ value, label }) => ({
    label,
    options: accounts.filter((account) => account.type === value),
  })).filter((group) => group.options.length > 0);
