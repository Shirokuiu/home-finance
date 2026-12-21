import type { CreditCardAccount } from '../types';

const FULL_PERCENT = 100;
export const getCreditDetails = ({
  creditLimit,
  debt,
}: Pick<CreditCardAccount, 'creditLimit' | 'debt'>) => ({
  available: Math.max(0, creditLimit - debt),
  progress: creditLimit > 0 ? (debt / creditLimit) * FULL_PERCENT : 0,
});
