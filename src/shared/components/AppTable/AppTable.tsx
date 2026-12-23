import { Table } from 'antd';
import { useEditableTable } from 'src/shared/components/AppTable/hooks';
import { DefaultEditableComponents } from 'src/shared/components/AppTable/constants';
import type { AppTableProps } from 'src/shared/components/AppTable/types';
import type { Key } from 'react';

function AppTable<T extends { key: Key }>({
  dataSource,
  columns,
  editable = true,
  onRowSave,
  scroll,
  locale,
  summary,
}: AppTableProps<T>) {
  const { dataSource: editableDataSource, editableColumns } = useEditableTable({
    initialDataSource: editable && !onRowSave ? dataSource : undefined,
    columns: editable ? columns : undefined,
    onRowSave,
  });

  return (
    <Table
      columns={editable ? editableColumns : columns}
      dataSource={editable && !onRowSave ? editableDataSource : dataSource}
      components={editable ? DefaultEditableComponents : undefined}
      scroll={scroll}
      locale={locale}
      summary={summary}
      pagination={false}
    />
  );
}

export default AppTable;
