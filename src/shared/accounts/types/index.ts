export type GracePeriodSettings = {
  mode?: 'statement' | 'first' | 'purchase' | 'none';
  days?: number;
  statementDay?: number;
  endDate?: string;
  repayment?: number;
};
export type MinimumPaymentSettings = {
  method: 'statement' | 'percent' | 'fixed';
  percent?: number;
  threshold?: number;
  fixedAmount?: number;
  nextAmount?: number;
  dueDate?: string;
};
export type SavingsInterestSettings = {
  method?: 'daily' | 'minimum' | 'average';
  frequency?: 'daily' | 'monthly' | 'quarterly' | 'yearly';
  paymentDay?: number;
};
type AccountBase = { id: string; name: string; description?: string };
export type DebitCardAccount = AccountBase & {
  type: 'DEBIT_CARD';
  lastFour?: string;
  balance: number;
  income: number;
  expenses: number;
};
export type CreditCardAccount = AccountBase & {
  type: 'CREDIT_CARD';
  lastFour?: string;
  creditLimit: number;
  debt: number;
  ownFunds?: number;
  grace?: GracePeriodSettings;
  payment?: MinimumPaymentSettings;
};
export type SavingsAccount = AccountBase & {
  type: 'SAVINGS_ACCOUNT';
  balance: number;
  rate?: number;
  interest: number;
  accrual?: SavingsInterestSettings;
};
export type Account = DebitCardAccount | CreditCardAccount | SavingsAccount;
export type AccountOption = { value: string; label: string; type: Account['type'] | 'cash' };
