import type { CategoryRecord } from 'src/modules/CategoryFormModule/types';
import type { Transaction } from 'src/shared/transactions/types';
import type { FinancialPeriod, PlanningState, MonthlyCategoryBudget, Amounts } from '../types';

export const getMonthBudgets = ({
  period,
  planning,
  categories,
  transactions,
  draft,
}: {
  period: FinancialPeriod;
  planning: PlanningState;
  categories: CategoryRecord[];
  transactions: Transaction[];
  draft?: Amounts;
}): MonthlyCategoryBudget[] => {
  const { opening, allocations, plans } = planning;
  return categories.flatMap(({ id, values }) => {
    if (values.type !== 'EXPENSE' || !values.planning) return [];
    const { strategy, amount: target, carryPositive, carryNegative } = values.planning;
    const changes = new Map<string, number>();
    let spent = 0;
    let funded = 0;
    // В начальном остатке уже учтена история до начала учёта.
    const hasOpening = opening.period <= period && opening.balances[id] !== undefined;
    if (opening.period < period) changes.set(opening.period, opening.balances[id] ?? 0);
    for (const allocation of allocations) {
      if (hasOpening && allocation.period < opening.period) continue;
      if (allocation.categoryId !== id || allocation.period > period) continue;
      if (allocation.period === period) {
        funded += allocation.amount;
        continue;
      }
      changes.set(allocation.period, (changes.get(allocation.period) ?? 0) + allocation.amount);
    }
    for (const entry of transactions) {
      if (entry.removed || entry.type !== 'EXPENSE' || entry.categoryId !== id) continue;
      const month = entry.date.slice(0, 7);
      if (hasOpening && month < opening.period) continue;
      if (month === period) spent += entry.amountKopecks;
      if (month < period) changes.set(month, (changes.get(month) ?? 0) - entry.amountKopecks);
    }
    let carried = 0;
    for (const month of [...changes.keys()].sort()) {
      const closing = carried + (changes.get(month) ?? 0);
      const keep = closing > 0 ? carryPositive : carryNegative;
      carried = keep ? closing : 0;
    }
    if (period === opening.period) carried += opening.balances[id] ?? 0;
    const saved = plans[period]?.[id];
    let recommended = Math.max(0, target - carried);
    if (strategy === 'fixed') recommended = target;
    if (strategy === 'manual') recommended = saved ?? 0;
    const planned = draft?.[id] ?? saved ?? recommended;
    return [
      {
        key: id,
        name: values.name,
        strategy,
        target,
        carried,
        recommended,
        planned,
        funded,
        spent,
        available: carried + funded - spent,
      },
    ];
  });
};
