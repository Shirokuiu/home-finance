import type { CategoryCardModuleProps } from 'src/modules/CategoryCard/types/types';
import {
  CATEGORY_PAYMENT_LABELS,
  UNSPECIFIED_PAYMENT_DAY,
} from 'src/modules/CategoryFormModule/constants';
import type { CategoryDraft, CategoryRecord } from 'src/modules/CategoryFormModule/types';
import { TransactionAmountType } from 'src/shared/constants';

export const getCategoryCardProps = ({
  draft,
  existing,
}: {
  draft: CategoryDraft;
  existing?: CategoryRecord;
}): CategoryCardModuleProps => {
  const name = draft.name?.trim() || 'Название категории';
  const common = { name, amount: existing?.amount ?? 0 };

  switch (draft.type) {
    case TransactionAmountType.Expense:
      return {
        ...common,
        type: draft.type,
        targetAmount:
          draft.hasBudget && draft.limit != null && draft.limit > 0 ? draft.limit : undefined,
        transactionCount: existing?.transactionCount ?? 0,
      };
    case TransactionAmountType.Income: {
      const incomePayments = draft.hasSchedule
        ? [
            { label: CATEGORY_PAYMENT_LABELS.Advance, day: draft.advanceDay },
            { label: CATEGORY_PAYMENT_LABELS.Settlement, day: draft.settlementDay },
          ].filter(({ day }) => day !== undefined && day !== UNSPECIFIED_PAYMENT_DAY)
        : undefined;

      return {
        ...common,
        type: draft.type,
        targetAmount: draft.monthlyIncome ?? undefined,
        incomePayments,
      };
    }
    case TransactionAmountType.Credit:
      return {
        ...common,
        type: draft.type,
        amount: draft.repaidPrincipal ?? 0,
        targetAmount: draft.principal != null && draft.principal > 0 ? draft.principal : undefined,
        nextPayment:
          draft.monthlyPayment != null || draft.paymentDay !== undefined
            ? { amount: draft.monthlyPayment ?? undefined, day: draft.paymentDay }
            : undefined,
      };
  }
};
