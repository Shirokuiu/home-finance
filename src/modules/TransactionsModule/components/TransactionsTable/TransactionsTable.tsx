import CreateTransferModal from 'src/modules/CreateTransferModal/CreateTransferModal';
import type { TransactionsTableProps } from './types/types';
import { useTransactionsTable } from 'src/modules/TransactionsModule/hooks/useTransactionsTable';
import { AppTable } from 'src/shared/components/AppTable';

function TransactionsTable({ filters }: TransactionsTableProps) {
  const { editing, closeTransfer, columns, dataSource, saveRow, messageHolder } =
    useTransactionsTable(filters);

  return (
    <>
      {messageHolder}
      {editing && <CreateTransferModal transfer={editing} onClose={closeTransfer} />}
      <AppTable scroll={{ x: 980 }} columns={columns} dataSource={dataSource} onRowSave={saveRow} />
    </>
  );
}

export default TransactionsTable;
