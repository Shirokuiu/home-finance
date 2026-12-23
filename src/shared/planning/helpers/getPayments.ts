import type { PaymentStatus, FinancialPeriod, PlanningState } from '../types';
import { getPaymentTotal } from './getPaymentTotal';

export const getPayments = ({
  period,
  planning,
  names,
  today,
}: {
  period: FinancialPeriod;
  planning: PlanningState;
  names: Map<string, string>;
  today: string;
}): PaymentStatus[] =>
  planning.obligations
    .flatMap((item) => {
      const { minimum, grace, dueDate, graceDate } = item;
      const paid = getPaymentTotal({ obligation: item, transfers: planning.transfers });
      const total = Math.max(minimum, grace);
      const remaining = Math.max(0, total - paid);
      const stages = [
        { date: dueDate, amount: minimum },
        { date: graceDate, amount: grace },
      ].filter((stage) => stage.date && stage.amount > 0);
      const current = stages.some(({ date }) => date?.startsWith(period));
      const overdue = stages.some(
        ({ date, amount }) => date && date < today && paid < amount && date.slice(0, 7) < period,
      );
      if (!current && !overdue) return [];
      const dates = stages
        .flatMap(({ date, amount }) => (date && amount > paid ? [date] : []))
        .sort();
      const nextDate = dates[0] ?? dueDate ?? graceDate ?? '';
      const due = Math.max(
        0,
        ...stages.map(({ date, amount }) =>
          date && date.slice(0, 7) <= period ? amount - paid : 0,
        ),
      );
      let status = 'Ожидает оплаты';
      if (paid > 0) status = 'Частично оплачено';
      if (minimum > 0 && paid >= minimum) status = 'Минимальный платёж внесён';
      if (remaining === 0) status = 'Оплачено';
      if (remaining > 0 && nextDate < today) status = 'Просрочено';
      return [
        {
          ...item,
          name: names.get(item.accountId) ?? 'Без названия',
          paid,
          total,
          remaining,
          due,
          nextDate,
          status,
          progress: total ? Math.min(100, Math.round((paid / total) * 100)) : 0,
        },
      ];
    })
    .sort((a, b) => a.nextDate.localeCompare(b.nextDate));
