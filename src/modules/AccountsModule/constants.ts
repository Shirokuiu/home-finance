import { ACCOUNT_GROUPS } from 'src/shared/accounts/constants';

export const ALL_ACCOUNT_TYPES = 'all';
export const ACCOUNT_TYPE_OPTIONS = [
  { label: 'Все', value: ALL_ACCOUNT_TYPES },
  ...ACCOUNT_GROUPS,
] as const;
