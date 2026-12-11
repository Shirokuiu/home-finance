import type { ReactNode } from 'react';
import type { TransactionAmountType } from 'src/shared/constants';

export type CategoryCardModuleProps = Readonly<{
  name: string;
  type: (typeof TransactionAmountType)[keyof typeof TransactionAmountType];
  amount: number;
  targetAmount: number;
  transactionCount?: number;
  nextPayment?: Readonly<{ amount: number; date: string }>;
  incomePayments?: readonly Readonly<{ label: string; amount?: number; date: string }>[];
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
  formattedTarget: string;
}>;

export type CategoryCardStatsProps = Pick<
  CategoryCardModuleProps,
  'type' | 'nextPayment' | 'incomePayments'
> & {
  formattedAverage: string;
  formattedDebt: string;
  formattedTransactionCount: string;
};
