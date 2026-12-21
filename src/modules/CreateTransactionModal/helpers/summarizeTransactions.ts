import { TransactionAmountType } from 'src/shared/constants';
import type { AccountOption } from 'src/shared/accounts/types';

import type { TransactionInput } from 'src/shared/transactions/types';

export const summarizeTransactions = ({
  transactions,
  accounts,
}: {
  transactions: readonly TransactionInput[];
  accounts: readonly AccountOption[];
}) => {
  let expenses = 0n;
  let income = 0n;
  let creditPurchases = 0n;

  for (const transaction of transactions) {
    if (transaction.type === TransactionAmountType.Expense) {
      const amount = BigInt(transaction.amountKopecks);
      expenses += amount;
      const account = accounts.find(({ value }) => value === transaction.accountId);

      if (account?.type === 'CREDIT_CARD') {
        creditPurchases += amount;
      }
    } else {
      income += BigInt(transaction.amountKopecks);
    }
  }

  return { expenses, income, creditPurchases };
};
