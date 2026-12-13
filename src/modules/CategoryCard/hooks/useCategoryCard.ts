import {
  CATEGORY_CARD_VARIANTS,
  EMPTY_TRANSACTION_COUNT,
  FULL_PERCENT,
  MIN_PERCENT,
  REMAINING_BUDGET_WARNING_THRESHOLD,
  RUB_FORMATTER,
  ZERO_AMOUNT,
} from 'src/modules/CategoryCard/constants';
import type { UseCategoryCardProps } from 'src/modules/CategoryCard/types/types';
import { TransactionAmountType } from 'src/shared/constants';

export const useCategoryCard = ({
  type,
  amount,
  targetAmount,
  transactionCount = EMPTY_TRANSACTION_COUNT,
}: UseCategoryCardProps) => {
  const isExpense = type === TransactionAmountType.Expense;
  const isCredit = type === TransactionAmountType.Credit;
  const variant = CATEGORY_CARD_VARIANTS[type];
  const amountPercent =
    targetAmount !== undefined && targetAmount > ZERO_AMOUNT
      ? (amount * FULL_PERCENT) / targetAmount
      : Number(amount > ZERO_AMOUNT) * FULL_PERCENT;
  const remainingPercent = Math.min(
    FULL_PERCENT,
    Math.max(MIN_PERCENT, Math.floor(FULL_PERCENT - amountPercent)),
  );
  const percent = isExpense ? remainingPercent : Math.round(amountPercent);
  const progress = Math.min(FULL_PERCENT, Math.max(MIN_PERCENT, percent));
  const average =
    transactionCount > EMPTY_TRANSACTION_COUNT ? amount / transactionCount : ZERO_AMOUNT;
  let tone: typeof variant.tone | 'yellow' | 'red' = variant.tone;

  if (
    isExpense &&
    targetAmount !== undefined &&
    remainingPercent < REMAINING_BUDGET_WARNING_THRESHOLD
  ) {
    tone = 'yellow';
  }

  if (isExpense && targetAmount !== undefined && amount > targetAmount) {
    tone = 'red';
  }

  return {
    isCredit,
    tone,
    badge: variant.badge,
    progressLabel: variant.progressLabel,
    percent,
    progress,
    formattedAmount: RUB_FORMATTER.format(amount),
    formattedTarget: targetAmount === undefined ? undefined : RUB_FORMATTER.format(targetAmount),
    formattedAverage: RUB_FORMATTER.format(average),
    formattedDebt: RUB_FORMATTER.format(
      Math.max(ZERO_AMOUNT, (targetAmount ?? ZERO_AMOUNT) - amount),
    ),
    formattedTransactionCount: transactionCount.toLocaleString('ru-RU'),
  };
};
