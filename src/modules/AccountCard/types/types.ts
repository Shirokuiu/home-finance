import type { ReactNode } from 'react';

export type DebitCardProps = { balance: number; income: number; expenses: number };
export type CreditCardProps = { creditLimit: number; debt: number };
export type SavingsAccountCardProps = { balance: number; rate: number; interest: number };
export type Account = { id: number; name: string } & (
  | ({ type: 'DEBIT_CARD' } & DebitCardProps)
  | ({ type: 'CREDIT_CARD' } & CreditCardProps)
  | ({ type: 'SAVINGS_ACCOUNT' } & SavingsAccountCardProps)
);
export type AccountCardModuleProps = { account: Account };
type AccountStat = { icon: ReactNode; value: string; label: string };
export type AccountCardDetailsProps = {
  amount: number;
  label?: string;
  progress?: number;
  stats: readonly [AccountStat, AccountStat];
};
