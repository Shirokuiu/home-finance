import type { CategoryRecord } from 'src/modules/CategoryFormModule/types';
import type { Account } from 'src/shared/accounts/types';
import { getAccountLabel } from 'src/shared/accounts/helpers';
import type { Transaction } from 'src/shared/transactions/types';
import type { Amounts, FinancialPeriod, PlanningState } from '../types';
import { getMonthBudgets } from './getMonthBudgets';
import { getPayments } from './getPayments';
import { getReserve } from './getReserve';
import { toKopecks } from './toKopecks';

export const getPlanningOverview = ({
  accounts,
  categories,
  planning,
  transactions,
  period,
  today,
  draft,
}: {
  accounts: Account[];
  categories: CategoryRecord[];
  transactions: Transaction[];
  planning: PlanningState;
  period: FinancialPeriod;
  today: string;
  draft?: Amounts;
}) => {
  const names = new Map(categories.map((item) => [item.id, item.values.name]));
  accounts.forEach((account) => names.set(account.id, getAccountLabel(account)));
  const rows = getMonthBudgets({ planning, categories, period, transactions, draft });
  const payments = getPayments({ planning, names, period, today });
  const loans = payments.reduce((sum, item) => sum + (item.kind === 'loan' ? item.due : 0), 0);
  // Фактические пополнения будущих месяцев уже занимают собственные деньги.
  const future = planning.allocations.reduce(
    (sum, item) => sum + (item.period > period ? item.amount : 0),
    0,
  );
  const reserve = getReserve({ accounts, rows, loans, future });
  const income = categories.reduce(
    (sum, { values }) =>
      sum + (values.type === 'INCOME' ? toKopecks(values.monthlyIncome ?? 0) : 0),
    0,
  );
  const planned = rows.reduce((sum, row) => sum + row.planned, 0);
  const upcoming = payments.reduce((sum, item) => sum + item.due, 0);
  return { rows, payments, reserve, income, planned, upcoming };
};
