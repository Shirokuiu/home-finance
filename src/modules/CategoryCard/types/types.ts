import type { ReactNode } from 'react';
import type { MONTH_END_PAYMENT_OPTION, TransactionAmountType } from 'src/shared/constants';

export type CategoryCardModuleProps = Readonly<{
  name: string;
  type: (typeof TransactionAmountType)[keyof typeof TransactionAmountType];
  amount: number;
  targetAmount?: number;
  transactionCount?: number;
  nextPayment?: CategoryCardPayment;
  incomePayments?: readonly (CategoryCardPayment & { label: string })[];
  icon?: ReactNode;
  onEdit?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
}>;

export type UseCategoryCardProps = Pick<
  CategoryCardModuleProps,
  'type' | 'amount' | 'targetAmount' | 'transactionCount'
>;

export type CategoryCardHeaderProps = Pick<
  CategoryCardModuleProps,
  'name' | 'type' | 'icon' | 'onEdit' | 'onDuplicate' | 'onDelete'
> & {
  badge: string;
};

export type CategoryCardProgressProps = Readonly<{
  isCredit: boolean;
  progressLabel: string;
  percent: number;
  progress: number;
  formattedAmount: string;
  formattedTarget?: string;
}>;

export type CategoryCardStatsProps = Pick<
  CategoryCardModuleProps,
  'type' | 'nextPayment' | 'incomePayments'
> & {
  formattedAverage: string;
  formattedDebt: string;
  formattedTransactionCount: string;
};

export type CategoryCardPayment = Readonly<{
  amount?: number;
  date?: string;
  day?: number | typeof MONTH_END_PAYMENT_OPTION.value;
}>;
export type CategoryCardPaymentDateProps = Pick<CategoryCardPayment, 'date' | 'day'>;
