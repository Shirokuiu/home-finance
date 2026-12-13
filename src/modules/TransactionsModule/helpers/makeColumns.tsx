import {
  AppTableTransactionAmountColumn,
  AppTableTransactionCategoryColumn,
  AppTableTransactionDateColumn,
  AppTableTransactionDescriptionColumn,
} from 'src/shared/components/AppTable/constants';
import { renderDefaultAmountColumn } from 'src/shared/components/AppTable';
import { getAmountEditValue } from 'src/modules/TransactionsModule/helpers/getAmountEditValue';
import { applyAmountEditValue } from 'src/modules/TransactionsModule/helpers/applyAmountEditValue';
import { applyDateEditValue } from 'src/modules/TransactionsModule/helpers/applyDateEditValue';
import type { AppTableColumn, TransactionDataType } from 'src/shared/components/AppTable/types';
import AppTableDateCellDefault from 'src/shared/components/AppTable/components/AppTableDateCellDefault/AppTableDateCellDefault';
import TransactionCategorySelect from 'src/shared/transactions/components/TransactionCategorySelect';
import TransactionRowRemoveButton from 'src/shared/transactions/components/TransactionRowRemoveButton';
import type { EntryCategory } from 'src/shared/transactions/types';

export const makeColumns = ({
  categories,
  removedKeys,
  onRowChange,
  onRowRemove,
  onRowRestore,
}: {
  categories: readonly EntryCategory[];
  removedKeys: TransactionDataType['key'][];
  onRowChange: (row: TransactionDataType) => void;
  onRowRemove?: (key: TransactionDataType['key']) => void;
  onRowRestore?: (key: TransactionDataType['key']) => void;
}): AppTableColumn<TransactionDataType>[] => [
  {
    ...AppTableTransactionCategoryColumn,
    width: '350px',
    hasEditableClassName: false,
    isActive: ({ key }) => !removedKeys.includes(key),
    render: (_, row) => (
      <TransactionCategorySelect
        categories={categories}
        value={row.categoryId}
        label="Категория транзакции"
        disableOpenOnArrowDown
        disabled={removedKeys.includes(row.key)}
        className="transactions-module__category-select"
        onChange={(categoryId) => onRowChange({ ...row, categoryId })}
      />
    ),
  },
  {
    ...AppTableTransactionDescriptionColumn,
    editControl: 'textarea',
    editable: ({ key }) => !removedKeys.includes(key),
    isActive: ({ key }) => !removedKeys.includes(key),
    render: (value: TransactionDataType['description']) => {
      if (!value) {
        return <span className="tp-style-italic tp-color-gray-300">Без описания</span>;
      }

      return <span style={{ whiteSpace: 'pre-wrap' }}>{value}</span>;
    },
  },
  {
    ...AppTableTransactionAmountColumn,
    width: '200px',
    editable: ({ key }) => !removedKeys.includes(key),
    isActive: ({ key }) => !removedKeys.includes(key),
    getEditValue: getAmountEditValue,
    applyEditValue: applyAmountEditValue,
    render: renderDefaultAmountColumn,
  },
  {
    ...AppTableTransactionDateColumn,
    width: '150px',
    editable: ({ key }) => !removedKeys.includes(key),
    isActive: ({ key }) => !removedKeys.includes(key),
    applyEditValue: applyDateEditValue,
    render: (value: TransactionDataType['date']) => <AppTableDateCellDefault value={value} />,
  },
  {
    key: 'options',
    dataIndex: 'options',
    width: '50px',
    render: (_, { key }) => {
      const removed = removedKeys.includes(key);

      return (
        <TransactionRowRemoveButton
          removed={removed}
          onClick={() => (removed ? onRowRestore?.(key) : onRowRemove?.(key))}
        />
      );
    },
  },
];
