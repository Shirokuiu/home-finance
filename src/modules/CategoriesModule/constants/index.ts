import { type SelectProps } from 'antd';
import { TransactionAmountType } from 'src/shared/constants';

export const CATEGORY_TRANSACTION_AMOUNT_TYPE_ALL = 'ALL';

export const TRANSACTION_TYPE_OPTIONS: SelectProps['options'] = [
  {
    label: 'Все',
    value: CATEGORY_TRANSACTION_AMOUNT_TYPE_ALL,
  },
  {
    label: 'Доход',
    value: TransactionAmountType.Income,
  },
  {
    label: 'Расход',
    value: TransactionAmountType.Expense,
  },
  {
    label: 'Кредит',
    value: TransactionAmountType.Credit,
  },
] as const;
