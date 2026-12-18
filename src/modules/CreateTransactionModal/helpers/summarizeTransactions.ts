import { TransactionAmountType } from 'src/shared/constants';
import { ACCOUNTS } from 'src/shared/transactions/constants';
import type { TransactionInput } from 'src/shared/transactions/types';

export const summarizeTransactions = (transactions: readonly TransactionInput[]) => {
  let expenses = 0n;
  let income = 0n;
  let creditPurchases = 0n;

  for (const transaction of transactions) {
    if (transaction.type === TransactionAmountType.Expense) {
      const amount = BigInt(transaction.amountKopecks);
      expenses += amount;
      const account = ACCOUNTS.find(({ id }) => id === transaction.accountId);

      if (account?.type === 'credit') {
        creditPurchases += amount;
      }
    } else {
      income += BigInt(transaction.amountKopecks);
    }
  }

  return { expenses, income, creditPurchases };
};
