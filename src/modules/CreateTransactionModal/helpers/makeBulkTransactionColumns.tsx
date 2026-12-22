import { Flex, Input } from 'antd';
import { AppSelect } from 'src/shared/components/AppSelect';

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
  accountGroups,
  categories,
  rows,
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
      const error = rowErrors.get(key)?.categoryId;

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
    width: 170,
    render: (_, { key, description }) => (
      <Input
        placeholder="Введите описание"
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
    key: 'accountId',
    title: 'Счёт',
    width: 230,
    render: (_, { key, accountId }) => {
      const error = rowErrors.get(key)?.accountId;
      const errorId = `account-error-${key}`;

      return (
        <>
          <AppSelect
            placeholder="Выберите счёт"
            aria-label="Счёт строки"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className="create-transaction-modal__control"
            options={accountGroups}
            popupMatchSelectWidth={false}
            value={accountId}
            status={error ? 'error' : undefined}
            onChange={(value: string) => onChange({ key, changes: { accountId: value } })}
            onOpenChange={onPopupChange}
          />
          {error && (
            <span id={errorId} className="create-transaction-modal__error">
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
        <TransactionRowRemoveButton disabled={rows.length <= 1} onClick={() => onRemove(key)} />
      </Flex>
    ),
  },
];
