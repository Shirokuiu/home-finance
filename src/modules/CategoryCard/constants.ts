import { LandmarkIcon, ReceiptIcon, WalletIcon } from 'src/assets/img';
import { TransactionAmountType } from 'src/shared/constants';

export const REMAINING_BUDGET_WARNING_THRESHOLD = 50;
export const MIN_PERCENT = 0;
export const FULL_PERCENT = 100;
export const ZERO_AMOUNT = 0;
export const EMPTY_TRANSACTION_COUNT = 0;
export const CATEGORY_CARD_PROGRESS_SIZE = ['100%', 8] as const satisfies [string, number];

export const CATEGORY_CARD_DEFAULT_ICONS = {
  [TransactionAmountType.Expense]: ReceiptIcon,
  [TransactionAmountType.Income]: WalletIcon,
  [TransactionAmountType.Credit]: LandmarkIcon,
} as const;

export const CATEGORY_CARD_VARIANTS = {
  [TransactionAmountType.Expense]: {
    badge: 'Расходы',
    progressLabel: 'Остаток бюджета',
    tone: 'green',
  },
  [TransactionAmountType.Income]: {
    badge: 'Доходы',
    progressLabel: 'Выполнение плана доходов',
    tone: 'purple',
  },
  [TransactionAmountType.Credit]: {
    badge: 'Кредит',
    progressLabel: 'Погашение кредита',
    tone: 'blue',
  },
} as const;

export const PAYMENT_DATE_FORMATTER = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
});

export const RUB_FORMATTER = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});
