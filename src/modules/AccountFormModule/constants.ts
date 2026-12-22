import { ACCOUNT_TYPES } from 'src/shared/accounts/constants';
import type { AccountDraft } from './types';
import { NON_NEGATIVE_AMOUNT_RULE } from 'src/modules/CategoryFormModule/constants';
import { validateMoney } from './helpers';

export const FORM_WIDTH = 640;
export const ACCOUNT_DEFAULTS = {
  type: 'DEBIT_CARD',
  name: '',
  balance: 0,
  debt: 0,
  payment: { method: 'statement' },
} as const satisfies AccountDraft;
export const ACCOUNT_NAME_PLACEHOLDERS = {
  DEBIT_CARD: 'Например, Зарплатная карта',
  CREDIT_CARD: 'Например, Кредитная карта Т-Банка',
  SAVINGS_ACCOUNT: 'Например, Копилка',
} as const satisfies Record<AccountDraft['type'], string>;

export const TYPE_OPTIONS = [
  { label: ACCOUNT_TYPES.DEBIT_CARD, value: 'DEBIT_CARD' },
  { label: ACCOUNT_TYPES.CREDIT_CARD, value: 'CREDIT_CARD' },
  { label: ACCOUNT_TYPES.SAVINGS_ACCOUNT, value: 'SAVINGS_ACCOUNT' },
] as const satisfies { label: string; value: AccountDraft['type'] }[];
export const GRACE_OPTIONS = [
  { label: 'Расчётный и платёжный периоды', value: 'statement' },
  { label: 'С первой покупки', value: 'first' },
  { label: 'Для отдельных покупок', value: 'purchase' },
  { label: 'Без льготного периода', value: 'none' },
] as const;
export const PAYMENT_OPTIONS = [
  { label: 'По выписке банка', value: 'statement' },
  { label: 'Процент от задолженности', value: 'percent' },
  { label: 'Фиксированная сумма', value: 'fixed' },
] as const;
export const INTEREST_OPTIONS = [
  { label: 'На ежедневный остаток', value: 'daily' },
  { label: 'На минимальный остаток за расчётный период', value: 'minimum' },
  { label: 'На среднемесячный остаток', value: 'average' },
] as const;
export const FREQUENCY_OPTIONS = [
  { label: 'Ежедневно', value: 'daily' },
  { label: 'Ежемесячно', value: 'monthly' },
  { label: 'Ежеквартально', value: 'quarterly' },
  { label: 'Ежегодно', value: 'yearly' },
] as const;
export const MONEY_RULES = [NON_NEGATIVE_AMOUNT_RULE, { validator: validateMoney }] as const;
export const REQUIRED_AMOUNT = { required: true, message: 'Введите сумму' } as const;
export const DAY_RULE = {
  type: 'integer',
  min: 1,
  max: 31,
  message: 'Укажите целый день от 1 до 31',
} as const;
export const CARD_RULE = { pattern: /^\d{4}$/, message: 'Введите ровно четыре цифры' } as const;
