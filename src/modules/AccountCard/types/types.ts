import type { ReactNode } from 'react';
import type {
  Account,
  DebitCardAccount,
  CreditCardAccount,
  SavingsAccount,
} from 'src/shared/accounts/types';

export type DebitCardProps = Pick<DebitCardAccount, 'balance' | 'income' | 'expenses'>;
export type CreditCardProps = Pick<CreditCardAccount, 'creditLimit' | 'debt' | 'ownFunds'>;
export type SavingsAccountCardProps = Pick<SavingsAccount, 'balance' | 'rate' | 'interest'>;
export type AccountCardModuleProps = { account: Account; onEdit: (account: Account) => void };
type AccountStat = { icon: ReactNode; value: string; label: string };
export type AccountCardDetailsProps = {
  amount: number;
  label?: string;
  progress?: number;
  stats: readonly [AccountStat, AccountStat];
};
