import type { TableProps } from 'antd';
import { type AppTableCellProps, type AppTableColumn } from 'src/shared/components/AppTable/types';
import type { Key } from 'react';
import { useCallback, useMemo, useState } from 'react';

export const useEditableTable = <T extends { key: Key }>({
  initialDataSource = [],
  columns = [],
  onRowSave,
}: {
  initialDataSource?: TableProps<T>['dataSource'];
  columns?: AppTableColumn<T>[];
  onRowSave?: (row: T) => void;
}) => {
  const [dataSource, setDataSource] = useState<NonNullable<TableProps<T>['dataSource']>>(
    initialDataSource ?? [],
  );

  const handleSave = useCallback(
    (row: T) => {
      if (onRowSave) {
        onRowSave(row);
        return;
      }

      setDataSource((prevData) => {
        const newData = [...prevData];
        const index = newData.findIndex((item) => row.key === item.key);

        if (index < 0) {
          return prevData;
        }

        const item = newData[index];
        newData.splice(index, 1, {
          ...item,
          ...row,
        });

        return newData;
      });
    },
    [onRowSave],
  );

  const editableColumns: AppTableColumn<T>[] = useMemo(
    () =>
      columns?.map((col, columnIndex) => ({
        ...col,
        onCell: (record: T, rowIndex): AppTableCellProps<T> => {
          const baseCellProps = col.onCell?.(record, rowIndex) ?? {};
          const isEditable =
            typeof col.editable === 'function' ? col.editable(record) : col.editable;
          const isActive = typeof col.isActive === 'function' ? col.isActive(record) : col.isActive;
          const hasEditableClassName =
            typeof col.hasEditableClassName === 'function'
              ? col.hasEditableClassName(record)
              : col.hasEditableClassName;

          return {
            ...baseCellProps,
            record,
            editable: isEditable,
            isActive,
            hasEditableClassName: hasEditableClassName ?? true,
            editControl: col.editControl ?? 'input',
            dataIndex: typeof col.dataIndex === 'string' ? col.dataIndex : String(col.key ?? ''),
            handleSave,
            getEditValue: col.getEditValue,
            applyEditValue: col.applyEditValue,
            rowIndex,
            columnIndex,
          };
        },
      })) ?? [],
    [columns, handleSave],
  );

  return {
    dataSource,
    editableColumns,
  };
};
