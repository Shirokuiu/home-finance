import { toKopecks } from 'src/shared/planning/helpers';
import { UNSPECIFIED_PAYMENT_DAY } from 'src/modules/CategoryFormModule/constants';
import type { CategoryDraft, CategoryValues } from 'src/modules/CategoryFormModule/types';
import { TransactionAmountType } from 'src/shared/constants';

export const getCategoryValues = (draft: CategoryDraft): CategoryValues | undefined => {
  const name = draft.name?.trim();

  if (!name) {
    return undefined;
  }

  const common = { name, description: draft.description?.trim() || undefined };

  switch (draft.type) {
    case TransactionAmountType.Expense: {
      const planning =
        draft.participates && draft.strategy
          ? {
              strategy: draft.strategy,
              amount: draft.strategy === 'manual' ? 0 : toKopecks(draft.allocationAmount ?? 0),
              carryPositive: Boolean(draft.carryPositive),
              carryNegative: Boolean(draft.carryNegative),
            }
          : undefined;
      if (!draft.hasBudget) {
        return { ...common, type: draft.type, planning };
      }

      if (draft.limit == null || !draft.period) {
        return undefined;
      }

      return {
        ...common,
        type: draft.type,
        planning,
        budget: { limit: draft.limit, period: draft.period },
      };
    }
    case TransactionAmountType.Income: {
      const schedule = draft.hasSchedule
        ? {
            advanceDay: draft.advanceDay === UNSPECIFIED_PAYMENT_DAY ? undefined : draft.advanceDay,
            settlementDay:
              draft.settlementDay === UNSPECIFIED_PAYMENT_DAY ? undefined : draft.settlementDay,
          }
        : undefined;

      return {
        ...common,
        type: draft.type,
        monthlyIncome: draft.monthlyIncome ?? undefined,
        schedule,
      };
    }
    case TransactionAmountType.Credit:
      if (draft.principal == null || draft.monthlyPayment == null || draft.paymentDay == null) {
        return undefined;
      }

      return {
        ...common,
        type: draft.type,
        principal: draft.principal,
        repaidPrincipal: draft.repaidPrincipal ?? 0,
        monthlyPayment: draft.monthlyPayment,
        paymentDay: draft.paymentDay,
      };
  }
};
