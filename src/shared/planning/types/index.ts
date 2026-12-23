export type FinancialPeriod = string;
export type BudgetAllocationStrategy = 'target' | 'fixed' | 'manual';
export type CategoryBudgetSettings = {
  strategy: BudgetAllocationStrategy;
  amount: number;
  carryPositive: boolean;
  carryNegative: boolean;
};
export type MonthlyCategoryBudget = {
  key: string;
  name: string;
  strategy: BudgetAllocationStrategy;
  target: number;
  carried: number;
  recommended: number;
  planned: number;
  funded: number;
  spent: number;
  available: number;
};
export type BudgetAllocation = {
  id: string;
  period: FinancialPeriod;
  categoryId: string;
  amount: number;
};
export type PaymentObligation = {
  id: string;
  accountId: string;
  kind: 'card' | 'loan';
  minimum: number;
  dueDate?: string;
  grace: number;
  graceDate?: string;
  paid: number;
};
export type Transfer = {
  id: string;
  from: string;
  to: string;
  amountKopecks: number;
  date: string;
  description?: string;
  obligationId?: string;
};
export type Amounts = Record<string, number>;
export type PlanningState = {
  plans: Record<FinancialPeriod, Amounts>;
  allocations: BudgetAllocation[];
  transfers: Transfer[];
  obligations: PaymentObligation[];
  opening: { period: FinancialPeriod; balances: Amounts };
};
export type PaymentStatus = PaymentObligation & {
  name: string;
  total: number;
  remaining: number;
  due: number;
  status: string;
  progress: number;
  nextDate: string;
};
export type Reserve = {
  own: number;
  debt: number;
  reserved: number;
  future: number;
  budget: number;
  free: number;
  deficit: number;
};
