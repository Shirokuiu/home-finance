import type { CreditCardProps } from 'src/modules/AccountCard/types/types';

const FULL_PERCENT = 100;
export const getCreditDetails = ({ creditLimit, debt }: CreditCardProps) => ({
  available: creditLimit - debt,
  progress: creditLimit > 0 ? (debt / creditLimit) * FULL_PERCENT : 0,
});
