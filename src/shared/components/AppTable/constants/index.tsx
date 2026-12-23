import {
  type AppTableColumn,
  type TransactionDataType,
} from 'src/shared/components/AppTable/types';
import { AppTableEditableRow, renderDefaultDateColumn } from 'src/shared/components/AppTable/index';
import AppTableEditableCell from 'src/shared/components/AppTable/components/AppTableEditableCell/AppTableEditableCell';
import {
  renderDefaultAmountColumn,
  renderDefaultCategoryColumn,
} from 'src/shared/components/AppTable/helpers';
import { TransactionAmountType } from 'src/shared/constants';

export const AmountTypeColorMap = {
  [TransactionAmountType.Income]: 'tp-color-green-500',
  [TransactionAmountType.Expense]: 'tp-color-red-500',
  [TransactionAmountType.Credit]: '',
  TRANSFER: '',
} as const;

export const AmountTypeSignMap = {
  [TransactionAmountType.Income]: '+',
  [TransactionAmountType.Expense]: '-',
  [TransactionAmountType.Credit]: '',
  TRANSFER: '',
} as const;

export const AppTableTransactionCategoryColumn = {
  key: 'category',
  title: 'Категория',
  dataIndex: 'category',
} as const satisfies AppTableColumn<TransactionDataType>;

export const AppTableTransactionDescriptionColumn = {
  key: 'description',
  title: 'Описание',
  dataIndex: 'description',
} as const satisfies AppTableColumn<TransactionDataType>;

export const AppTableTransactionAmountColumn = {
  key: 'amount',
  title: 'Сумма',
  dataIndex: 'amount',
} as const satisfies AppTableColumn<TransactionDataType>;

export const AppTableTransactionDateColumn = {
  key: 'date',
  title: 'Дата',
  dataIndex: 'date',
} as const satisfies AppTableColumn<TransactionDataType>;

export const DEFAULT_TRANSACTION_COLUMNS: AppTableColumn<TransactionDataType>[] = [
  { ...AppTableTransactionCategoryColumn, render: renderDefaultCategoryColumn },
  AppTableTransactionDescriptionColumn,
  { ...AppTableTransactionAmountColumn, render: renderDefaultAmountColumn },
  { ...AppTableTransactionDateColumn, render: renderDefaultDateColumn },
];

export const DefaultEditableComponents = {
  body: {
    row: AppTableEditableRow,
    cell: AppTableEditableCell,
  },
} as const;
