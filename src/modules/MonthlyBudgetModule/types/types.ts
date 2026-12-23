import type { Dispatch, SetStateAction } from 'react';
import type { MonthlyCategoryBudget, FinancialPeriod, Amounts } from 'src/shared/planning/types';

export type MonthlyBudgetModuleProps = {
  period: FinancialPeriod;
  rows: MonthlyCategoryBudget[];
  free: number;
  setDraft: Dispatch<SetStateAction<Amounts>>;
};
export type AllocationModalProps = Pick<MonthlyBudgetModuleProps, 'rows' | 'free' | 'period'> & {
  onClose: () => void;
};
