import { toRubles } from 'src/shared/planning/helpers';
import { CATEGORY_FORM_DEFAULTS } from 'src/modules/CategoryFormModule/constants';
import type { CategoryDraft, CategoryValues } from 'src/modules/CategoryFormModule/types';
import { TransactionAmountType } from 'src/shared/constants';

export const getCategoryDraft = (values?: CategoryValues): CategoryDraft => {
  if (!values) {
    return CATEGORY_FORM_DEFAULTS;
  }

  const common = {
    ...CATEGORY_FORM_DEFAULTS,
    type: values.type,
    name: values.name,
    description: values.description,
  };

  switch (values.type) {
    case TransactionAmountType.Expense:
      return {
        ...common,
        participates: Boolean(values.planning),
        strategy: values.planning?.strategy ?? 'target',
        allocationAmount: values.planning ? toRubles(values.planning.amount) : undefined,
        carryPositive: values.planning?.carryPositive ?? true,
        carryNegative: values.planning?.carryNegative ?? true,
        hasBudget: Boolean(values.budget),
        limit: values.budget?.limit,
        period: values.budget?.period ?? CATEGORY_FORM_DEFAULTS.period,
      };
    case TransactionAmountType.Income:
      return {
        ...common,
        monthlyIncome: values.monthlyIncome,
        hasSchedule: Boolean(values.schedule),
        advanceDay: values.schedule?.advanceDay ?? CATEGORY_FORM_DEFAULTS.advanceDay,
        settlementDay: values.schedule?.settlementDay ?? CATEGORY_FORM_DEFAULTS.settlementDay,
      };
    case TransactionAmountType.Credit:
      return {
        ...common,
        principal: values.principal,
        repaidPrincipal: values.repaidPrincipal,
        monthlyPayment: values.monthlyPayment,
        paymentDay: values.paymentDay,
      };
  }
};
