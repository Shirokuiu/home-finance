export const PERIOD_FORMAT = 'YYYY-MM';
export const STRATEGIES = {
  target: 'До целевой суммы',
  fixed: 'Фиксированное пополнение',
  manual: 'Ручное пополнение',
} as const;
export const STRATEGY_OPTIONS = Object.entries(STRATEGIES).map(([value, label]) => ({
  value,
  label,
}));
export const TRANSFER_FILTER = 'TRANSFER';
