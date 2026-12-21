import { KOPECKS_PER_RUBLE } from 'src/shared/transactions/constants';

export const validateMoney = (_: unknown, value?: number | null) => {
  if (value == null) return Promise.resolve();
  const valid =
    Number.isSafeInteger(Math.round(value * KOPECKS_PER_RUBLE)) &&
    /^-?\d+(\.\d{1,2})?$/.test(String(value));
  return valid
    ? Promise.resolve()
    : Promise.reject(new Error('Укажите сумму с точностью до копеек'));
};
