import { AppTable } from 'src/shared/components/AppTable';
import { BULK_TABLE_SCROLL } from 'src/modules/CreateTransactionModal/constants';
import { makeBulkTransactionColumns } from 'src/modules/CreateTransactionModal/helpers/makeBulkTransactionColumns';
import type { BulkTransactionsTableProps } from 'src/modules/CreateTransactionModal/types';
import { useMemo } from 'react';

function BulkTransactionsTable(props: BulkTransactionsTableProps) {
  const columns = useMemo(() => makeBulkTransactionColumns(props), [props]);

  return (
    <AppTable
      editable={false}
      dataSource={props.rows}
      columns={columns}
      scroll={BULK_TABLE_SCROLL}
      locale={{ emptyText: 'Добавьте строку для ввода транзакции' }}
    />
  );
}

export default BulkTransactionsTable;
