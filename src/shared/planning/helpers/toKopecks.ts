import { KOPECKS_PER_RUBLE } from 'src/shared/transactions/constants';

export const toKopecks = (amount: number) => Math.round(amount * KOPECKS_PER_RUBLE);
