import type { CategoryBudgetSettings, BudgetAllocationStrategy } from 'src/shared/planning/types';
import type { CategoryCardModuleProps } from 'src/modules/CategoryCard/types/types';
import type { MONTH_END_PAYMENT_OPTION, TransactionAmountType } from 'src/shared/constants';

export type CategoryType = CategoryCardModuleProps['type'];
export type BudgetPeriod = 'week' | 'month' | 'year';
type CreditPaymentDay = number | typeof MONTH_END_PAYMENT_OPTION.value;

type CategoryCommonValues = Readonly<{ name: string; description?: string }>;

export type CategoryValues = CategoryCommonValues &
  (
    | {
        type: typeof TransactionAmountType.Expense;
        planning?: CategoryBudgetSettings;
        budget?: Readonly<{ limit: number; period: BudgetPeriod }>;
      }
    | {
        type: typeof TransactionAmountType.Income;
        monthlyIncome?: number;
        schedule?: Readonly<{ advanceDay?: number; settlementDay?: number }>;
      }
    | {
        type: typeof TransactionAmountType.Credit;
        principal: number;
        repaidPrincipal: number;
        monthlyPayment: number;
        paymentDay: CreditPaymentDay;
      }
  );

export type CategoryRecord = Readonly<{
  id: string;
  values: CategoryValues;
  amount: number;
  transactionCount?: number;
}>;

// Черновик содержит неполные и временно скрытые поля. В стор попадают только CategoryValues.
export type CategoryDraft = {
  type: CategoryType;
  name?: string;
  description?: string;
  participates?: boolean;
  strategy?: BudgetAllocationStrategy;
  allocationAmount?: number;
  carryPositive?: boolean;
  carryNegative?: boolean;
  hasBudget?: boolean;
  limit?: number | null;
  period?: BudgetPeriod;
  monthlyIncome?: number | null;
  hasSchedule?: boolean;
  advanceDay?: number;
  settlementDay?: number;
  principal?: number | null;
  repaidPrincipal?: number | null;
  monthlyPayment?: number | null;
  paymentDay?: CreditPaymentDay;
};

export type CategoryFormSession = Readonly<{ id: string }> &
  ({ mode: 'create' } | { mode: 'edit'; category: CategoryRecord });

export type CategoryFormModuleProps = Readonly<{
  session?: CategoryFormSession;
  onClose: () => void;
  onSave: (values: CategoryValues) => void;
}>;

export type CategoryFormProps = Readonly<{
  formId: string;
  session: CategoryFormSession;
  onSave: CategoryFormModuleProps['onSave'];
}>;

export type ExpenseCategoryFieldsProps = Pick<CategoryDraft, 'hasBudget'>;
export type IncomeCategoryFieldsProps = Pick<CategoryDraft, 'hasSchedule'>;
export type UseCategoryFormProps = Pick<CategoryFormProps, 'session' | 'onSave'>;
