import { AppTable } from 'src/shared/components/AppTable';
import { BULK_TABLE_SCROLL } from 'src/modules/CreateTransactionModal/constants';
import { makeBulkTransactionColumns } from 'src/modules/CreateTransactionModal/helpers/makeBulkTransactionColumns';
import type { BulkTransactionsTableProps } from 'src/modules/CreateTransactionModal/types';

function BulkTransactionsTable(props: BulkTransactionsTableProps) {
  return (
    <AppTable
      editable={false}
      dataSource={props.rows}
      columns={makeBulkTransactionColumns(props)}
      scroll={BULK_TABLE_SCROLL}
      locale={{ emptyText: 'Добавьте строку для ввода транзакции' }}
    />
  );
}

export default BulkTransactionsTable;
