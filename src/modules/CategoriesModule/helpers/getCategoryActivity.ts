import { format, startOfMonth, startOfWeek, startOfYear } from 'date-fns';
import type { CategoryRecord } from 'src/modules/CategoryFormModule/types';
import { TransactionAmountType } from 'src/shared/constants';
import { KOPECKS_PER_RUBLE } from 'src/shared/transactions/constants';
import type { Transaction } from 'src/shared/transactions/types';

export const getCategoryActivity = ({
  categories,
  transactions,
  now = new Date(),
}: {
  categories: readonly CategoryRecord[];
  transactions: readonly Transaction[];
  now?: Date;
}) => {
  const formatDate = (date: Date) => format(date, 'yyyy-MM-dd');
  const today = formatDate(now);
  const starts = {
    week: formatDate(startOfWeek(now, { weekStartsOn: 1 })),
    month: formatDate(startOfMonth(now)),
    year: formatDate(startOfYear(now)),
  };
  const periods = new Map(
    categories.map(
      ({ id, values }) =>
        [
          id,
          values.type === TransactionAmountType.Expense ? values.budget?.period : 'month',
        ] as const,
    ),
  );
  const totals = new Map<string, { kopecks: bigint; count: number }>();

  for (const transaction of transactions) {
    const period = periods.get(transaction.categoryId);
    if (
      transaction.removed ||
      transaction.date > today ||
      (period && transaction.date < starts[period])
    ) {
      continue;
    }

    const total = totals.get(transaction.categoryId) ?? { kopecks: 0n, count: 0 };
    totals.set(transaction.categoryId, {
      kopecks: total.kopecks + BigInt(transaction.amountKopecks),
      count: total.count + 1,
    });
  }

  return categories.map((category) => {
    const total = totals.get(category.id);
    if (!total) {
      return category;
    }

    // У демонстрационных категорий есть накопленные суммы до появления журнала операций.
    const openingKopecks = BigInt(Math.round(category.amount * KOPECKS_PER_RUBLE));
    return {
      ...category,
      amount: Number(openingKopecks + total.kopecks) / KOPECKS_PER_RUBLE,
      transactionCount: (category.transactionCount ?? 0) + total.count,
    };
  });
};
