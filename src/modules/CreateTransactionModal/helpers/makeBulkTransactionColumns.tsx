import { Flex, Input } from 'antd';
import TransactionAmountInput from 'src/modules/CreateTransactionModal/components/TransactionAmountInput';
import TransactionDateInput from 'src/modules/CreateTransactionModal/components/TransactionDateInput';
import type {
  BulkTransactionRow,
  BulkTransactionsTableProps,
} from 'src/modules/CreateTransactionModal/types';
import {
  AppTableTransactionAmountColumn,
  AppTableTransactionCategoryColumn,
  AppTableTransactionDateColumn,
  AppTableTransactionDescriptionColumn,
} from 'src/shared/components/AppTable/constants';
import type { AppTableColumn } from 'src/shared/components/AppTable/types';
import TransactionCategorySelect from 'src/shared/transactions/components/TransactionCategorySelect';
import TransactionRowRemoveButton from 'src/shared/transactions/components/TransactionRowRemoveButton';

export const makeBulkTransactionColumns = ({
  categories,
  accountId,
  rowErrors,
  onChange,
  onRemove,
  onPopupChange,
}: BulkTransactionsTableProps): AppTableColumn<BulkTransactionRow>[] => [
  {
    key: AppTableTransactionCategoryColumn.key,
    title: AppTableTransactionCategoryColumn.title,
    width: 290,
    render: (_, { key, categoryId }) => {
      const errors = rowErrors.get(key);
      const error = errors?.categoryId ?? (accountId ? errors?.accountId : undefined);

      return (
        <>
          <TransactionCategorySelect
            id={`bulk-category-${key}`}
            categories={categories}
            value={categoryId}
            label="Категория строки"
            className="create-transaction-modal__control"
            error={Boolean(error)}
            describedBy={error ? `category-error-${key}` : undefined}
            onChange={(value) => onChange({ key, changes: { categoryId: value } })}
            onOpenChange={onPopupChange}
          />
          {error && (
            <span id={`category-error-${key}`} className="create-transaction-modal__error">
              {error}
            </span>
          )}
        </>
      );
    },
  },
  {
    key: AppTableTransactionDescriptionColumn.key,
    title: AppTableTransactionDescriptionColumn.title,
    render: (_, { key, description }) => (
      <Input
        aria-label="Описание строки"
        value={description}
        onChange={(event) => onChange({ key, changes: { description: event.target.value } })}
      />
    ),
  },
  {
    key: AppTableTransactionAmountColumn.key,
    title: 'Сумма, ₽',
    width: 135,
    render: (_, { key, categoryId, amount }) => {
      const error = rowErrors.get(key)?.amount;
      const type = categories.find(({ id }) => id === categoryId)?.type;

      return (
        <>
          <TransactionAmountInput
            label="Сумма строки, ₽"
            value={amount}
            type={type}
            error={Boolean(error)}
            describedBy={error ? `amount-error-${key}` : undefined}
            onChange={(value) => onChange({ key, changes: { amount: value } })}
          />
          {error && (
            <span id={`amount-error-${key}`} className="create-transaction-modal__error">
              {error}
            </span>
          )}
        </>
      );
    },
  },
  {
    key: AppTableTransactionDateColumn.key,
    title: AppTableTransactionDateColumn.title,
    width: 155,
    render: (_, { key, date }) => {
      const error = rowErrors.get(key)?.date;

      return (
        <div data-transaction-last-cell>
          <TransactionDateInput
            label="Дата строки"
            value={date}
            error={Boolean(error)}
            describedBy={error ? `date-error-${key}` : undefined}
            onChange={(value) => onChange({ key, changes: { date: value } })}
            onOpenChange={onPopupChange}
          />
          {error && (
            <span id={`date-error-${key}`} className="create-transaction-modal__error">
              {error}
            </span>
          )}
        </div>
      );
    },
  },
  {
    key: 'options',
    title: 'Действия',
    width: 100,
    render: (_, { key }) => (
      <Flex justify="center">
        <TransactionRowRemoveButton onClick={() => onRemove(key)} />
      </Flex>
    ),
  },
];
