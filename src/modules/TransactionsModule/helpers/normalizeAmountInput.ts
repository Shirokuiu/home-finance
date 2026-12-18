import { AmountRegex, SIGN_CAPTURE_GROUP_INDEX } from 'src/modules/TransactionsModule/constants';
import { isAmountSign } from 'src/modules/TransactionsModule/helpers/isAmountSign';
import type { TransactionDataTypeAmount } from 'src/shared/components/AppTable/types';
import { TransactionAmountType } from 'src/shared/constants';
import { formatTransactionAmount, parseTransactionAmount } from 'src/shared/transactions/helpers';

export const normalizeAmountInput = ({
  input,
  previousAmount,
}: {
  input: string;
  previousAmount: TransactionDataTypeAmount;
}): TransactionDataTypeAmount => {
  const explicitSign = input.match(AmountRegex.Sign)?.[SIGN_CAPTURE_GROUP_INDEX];
  const kopecks = parseTransactionAmount(input.replace(AmountRegex.Sign, ''));

  if (kopecks === undefined) {
    return previousAmount;
  }

  const typeBySignMap = { '+': TransactionAmountType.Income, '-': TransactionAmountType.Expense };

  return {
    type: isAmountSign(explicitSign) ? typeBySignMap[explicitSign] : previousAmount.type,
    value: formatTransactionAmount(kopecks),
  };
};
