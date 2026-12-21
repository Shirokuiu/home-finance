import type { Account } from 'src/shared/accounts/types';

export const getAccountLabel = (account: Account) =>
  'lastFour' in account && account.lastFour
    ? `${account.name} •• ${account.lastFour}`
    : account.name;
