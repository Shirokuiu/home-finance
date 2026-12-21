import { useMemo } from 'react';
import { summarizeTransactions } from 'src/modules/CreateTransactionModal/helpers/summarizeTransactions';
import type { BulkTransactionsSummaryProps } from 'src/modules/CreateTransactionModal/types';
import { formatTransactionAmount } from 'src/shared/transactions/helpers';

function BulkTransactionsSummary({ accounts, ready }: BulkTransactionsSummaryProps) {
  const { expenses, income, creditPurchases } = useMemo(
    () => summarizeTransactions({ transactions: ready, accounts }),
    [ready, accounts],
  );

  return (
    <dl className="create-transaction-modal__summary" aria-label="Итого по пакету">
      <div>
        <dt>Готово к сохранению</dt>
        <dd>{ready.length}</dd>
      </div>
      <div>
        <dt>Расходы</dt>
        <dd data-tone={expenses > 0n ? 'expense' : undefined}>
          {formatTransactionAmount(expenses)} ₽
        </dd>
      </div>
      <div>
        <dt>Доходы</dt>
        <dd data-tone={income > 0n ? 'income' : undefined}>{formatTransactionAmount(income)} ₽</dd>
      </div>
      <div>
        <dt>Покупки по кредитным картам</dt>
        <dd data-tone={creditPurchases > 0n ? 'credit' : undefined}>
          {formatTransactionAmount(creditPurchases)} ₽
        </dd>
      </div>
    </dl>
  );
}

export default BulkTransactionsSummary;
