import { KOPECKS_PER_RUBLE } from 'src/shared/transactions/constants';

const INTEGER_FORMATTER = new Intl.NumberFormat('ru-RU');
const KOPECKS_PER_RUBLE_BIGINT = BigInt(KOPECKS_PER_RUBLE);

export const formatTransactionAmount = (value: number | bigint) => {
  const kopecks = BigInt(value);
  const rubles = INTEGER_FORMATTER.format(kopecks / KOPECKS_PER_RUBLE_BIGINT);
  const remainder = kopecks % KOPECKS_PER_RUBLE_BIGINT;

  return remainder ? `${rubles},${String(remainder).padStart(2, '0')}` : rubles;
};
