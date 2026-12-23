import { SwapOutlined, EditOutlined } from '@ant-design/icons';
import { Flex } from 'antd';
import { AppButton } from 'src/shared/components/AppButton';
import type { Transfer } from 'src/shared/planning/types';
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
  onEditTransfer,
  onRemoveTransfer,
  onRowChange,
  onRowRemove,
  onRowRestore,
}: {
  categories: readonly EntryCategory[];
  removedKeys: TransactionDataType['key'][];
  onEditTransfer: (transfer: Transfer) => void;
  onRemoveTransfer: (transfer: Transfer) => void;
  onRowChange: (row: TransactionDataType) => void;
  onRowRemove?: (key: TransactionDataType['key']) => void;
  onRowRestore?: (key: TransactionDataType['key']) => void;
}): AppTableColumn<TransactionDataType>[] => [
  {
    ...AppTableTransactionCategoryColumn,
    width: '350px',
    hasEditableClassName: false,
    isActive: ({ key }) => !removedKeys.includes(key),
    render: (_, row) =>
      row.transfer ? (
        <Flex gap={8} align="center">
          <SwapOutlined />
          <strong>Перевод между счетами</strong>
        </Flex>
      ) : (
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
    editable: ({ key, transfer }) => !transfer && !removedKeys.includes(key),
    isActive: ({ key }) => !removedKeys.includes(key),
    render: (value: TransactionDataType['description'], row) => {
      if (row.transfer)
        return (
          <Flex vertical gap={4}>
            <span>{row.route}</span>
            {value && <small>{value}</small>}
          </Flex>
        );
      if (!value) {
        return <span className="tp-style-italic tp-color-gray-300">Без описания</span>;
      }

      return <span style={{ whiteSpace: 'pre-wrap' }}>{value}</span>;
    },
  },
  {
    ...AppTableTransactionAmountColumn,
    width: '200px',
    editable: ({ key, transfer }) => !transfer && !removedKeys.includes(key),
    isActive: ({ key }) => !removedKeys.includes(key),
    getEditValue: getAmountEditValue,
    applyEditValue: applyAmountEditValue,
    render: renderDefaultAmountColumn,
  },
  {
    ...AppTableTransactionDateColumn,
    width: '150px',
    editable: ({ key, transfer }) => !transfer && !removedKeys.includes(key),
    isActive: ({ key }) => !removedKeys.includes(key),
    applyEditValue: applyDateEditValue,
    render: (value: TransactionDataType['date']) => <AppTableDateCellDefault value={value} />,
  },
  {
    key: 'options',
    dataIndex: 'options',
    width: '90px',
    render: (_, { key, transfer }) => {
      if (transfer)
        return (
          <Flex>
            <AppButton
              type="text"
              aria-label="Редактировать перевод"
              icon={<EditOutlined />}
              onClick={() => onEditTransfer(transfer)}
            />
            <TransactionRowRemoveButton onClick={() => onRemoveTransfer(transfer)} />
          </Flex>
        );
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
