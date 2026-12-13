import { TransactionAmountType } from 'src/shared/constants';
import type { TransactionInput } from 'src/shared/transactions/types';

export const summarizeTransactions = (transactions: readonly TransactionInput[]) => {
  let expenses = 0n;
  let income = 0n;

  for (const transaction of transactions) {
    if (transaction.type === TransactionAmountType.Expense) {
      expenses += BigInt(transaction.amountKopecks);
    } else {
      income += BigInt(transaction.amountKopecks);
    }
  }

  return { expenses, income };
};
