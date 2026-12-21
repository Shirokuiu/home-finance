import type { CreditCardAccount } from '../types';
import { KOPECKS_PER_RUBLE } from 'src/shared/transactions/constants';

const FULL_PERCENT = 100;
export const getCreditDetails = ({
  creditLimit,
  debt,
  ownFunds = 0,
}: Pick<CreditCardAccount, 'creditLimit' | 'debt' | 'ownFunds'>) => ({
  available:
    (Math.round(creditLimit * KOPECKS_PER_RUBLE) -
      Math.round(debt * KOPECKS_PER_RUBLE) +
      Math.round(ownFunds * KOPECKS_PER_RUBLE)) /
    KOPECKS_PER_RUBLE,
  progress: creditLimit > 0 ? (debt / creditLimit) * FULL_PERCENT : 0,
});
