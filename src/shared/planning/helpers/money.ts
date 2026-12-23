import { formatTransactionAmount } from 'src/shared/transactions/helpers';

export const money = (amount: number) =>
  `${amount < 0 ? '−' : ''}${formatTransactionAmount(Math.abs(amount))} ₽`;
