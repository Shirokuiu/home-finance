import type { PaymentObligation, Transfer } from '../types';

export const getPaymentTotal = ({
  obligation,
  transfers,
}: {
  obligation: PaymentObligation;
  transfers: Transfer[];
}) =>
  transfers.reduce(
    (sum, item) => (item.obligationId === obligation.id ? sum + item.amountKopecks : sum),
    obligation.paid,
  );
