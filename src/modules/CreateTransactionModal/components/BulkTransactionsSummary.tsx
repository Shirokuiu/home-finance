import { useMemo } from 'react';
import { summarizeTransactions } from 'src/modules/CreateTransactionModal/helpers/summarizeTransactions';
import type { BulkTransactionsSummaryProps } from 'src/modules/CreateTransactionModal/types';
import { ACCOUNTS } from 'src/shared/transactions/constants';
import { formatTransactionAmount } from 'src/shared/transactions/helpers';

function BulkTransactionsSummary({ ready, accountId }: BulkTransactionsSummaryProps) {
  const account = useMemo(() => ACCOUNTS.find(({ id }) => id === accountId), [accountId]);
  const { expenses, income } = useMemo(() => summarizeTransactions(ready), [ready]);

  return (
    <dl className="create-transaction-modal__summary" aria-label="Итого по пакету">
      <div>
        <dt>Готово к сохранению</dt>
        <dd>{ready.length}</dd>
      </div>
      <div>
        <dt>Расходы</dt>
        <dd>{formatTransactionAmount(expenses)} ₽</dd>
      </div>
      <div>
        <dt>Доходы</dt>
        <dd>{formatTransactionAmount(income)} ₽</dd>
      </div>
      {account?.type === 'credit' && (
        <div>
          <dt>Покупки по кредитной карте</dt>
          <dd>{formatTransactionAmount(expenses)} ₽</dd>
        </div>
      )}
    </dl>
  );
}

export default BulkTransactionsSummary;
