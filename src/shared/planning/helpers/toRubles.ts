import { KOPECKS_PER_RUBLE } from 'src/shared/transactions/constants';

export const toRubles = (amount: number) => amount / KOPECKS_PER_RUBLE;
