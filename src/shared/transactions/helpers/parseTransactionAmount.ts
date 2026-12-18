import { KOPECKS_PER_RUBLE } from 'src/shared/transactions/constants';

export const parseTransactionAmount = (input: string) => {
  const match = /^(\d+)(?:[.,](\d{1,2})?)?$/.exec(input.trim().replace(/\s+/g, ''));

  if (!match) {
    return undefined;
  }

  const kopecks = Number(match[1]) * KOPECKS_PER_RUBLE + Number((match[2] ?? '').padEnd(2, '0'));

  return Number.isSafeInteger(kopecks) && kopecks > 0 ? kopecks : undefined;
};
