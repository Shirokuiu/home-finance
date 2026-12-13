import { useTransactionsTable } from 'src/modules/TransactionsModule/hooks/useTransactionsTable';
import { AppTable } from 'src/shared/components/AppTable';

function TransactionsTable() {
  const { columns, dataSource, saveRow, messageHolder } = useTransactionsTable();

  return (
    <>
      {messageHolder}
      <AppTable columns={columns} dataSource={dataSource} onRowSave={saveRow} />
    </>
  );
}

export default TransactionsTable;
