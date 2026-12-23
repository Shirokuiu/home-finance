import type { SelectProps } from 'antd';
import { MONTH_END_PAYMENT_OPTION, TransactionAmountType } from 'src/shared/constants';
import type { CategoryDraft } from 'src/modules/CategoryFormModule/types';

export const CATEGORY_FORM_WIDTH = 580;
export const FIRST_PAYMENT_DAY = 1;
export const LAST_PAYMENT_DAY = 31;
export const UNSPECIFIED_PAYMENT_DAY = 0;
export const CATEGORY_PAYMENT_LABELS = { Advance: 'Аванс', Settlement: 'Расчёт' } as const;

export const CATEGORY_FORM_DEFAULTS = {
  type: TransactionAmountType.Expense,
  period: 'month',
  strategy: 'target',
  carryPositive: true,
  carryNegative: true,
  repaidPrincipal: 0,
  advanceDay: UNSPECIFIED_PAYMENT_DAY,
  settlementDay: UNSPECIFIED_PAYMENT_DAY,
} as const satisfies CategoryDraft;

export const CATEGORY_FORM_COPY = {
  create: {
    title: 'Создание категории',
    subtitle: 'Заполните параметры новой категории',
    submit: 'Создать категорию',
  },
  edit: {
    title: 'Редактирование категории',
    subtitle: 'Измените параметры категории',
    submit: 'Сохранить изменения',
  },
} as const;

export const CATEGORY_NAME_PLACEHOLDERS = {
  [TransactionAmountType.Expense]: 'Например, Продукты',
  [TransactionAmountType.Income]: 'Например, Зарплата',
  [TransactionAmountType.Credit]: 'Например, Потребительский кредит',
} as const;

export const BUDGET_PERIOD_OPTIONS = [
  { label: 'Неделя', value: 'week' },
  { label: 'Месяц', value: 'month' },
  { label: 'Год', value: 'year' },
] as const satisfies NonNullable<SelectProps['options']>;

export const PAYMENT_DAY_OPTIONS = Array.from({ length: LAST_PAYMENT_DAY }, (_, index) => ({
  label: String(index + FIRST_PAYMENT_DAY),
  value: index + FIRST_PAYMENT_DAY,
}));

export const OPTIONAL_PAYMENT_DAY_OPTIONS = [
  { label: 'Не указан', value: UNSPECIFIED_PAYMENT_DAY },
  ...PAYMENT_DAY_OPTIONS,
] as const satisfies NonNullable<SelectProps['options']>;

export const CREDIT_PAYMENT_DAY_OPTIONS = [
  ...PAYMENT_DAY_OPTIONS,
  MONTH_END_PAYMENT_OPTION,
] as const satisfies NonNullable<SelectProps['options']>;

export const CREDIT_PAYMENT_DAY_RULE = {
  type: 'enum',
  enum: CREDIT_PAYMENT_DAY_OPTIONS.map(({ value }) => value),
  message: 'Выберите день платежа из списка',
} as const;

export const CATEGORY_GROUPS = [
  { type: TransactionAmountType.Expense, title: 'Расходы' },
  { type: TransactionAmountType.Income, title: 'Доходы' },
  { type: TransactionAmountType.Credit, title: 'Кредиты' },
] as const;

export const CATEGORY_TYPE_OPTIONS = CATEGORY_GROUPS.map(({ type, title }) => ({
  label: title,
  value: type,
}));

export const NON_NEGATIVE_AMOUNT_RULE = {
  type: 'number',
  min: 0,
  message: 'Укажите сумму не меньше 0 ₽',
} as const;

export const POSITIVE_AMOUNT_RULE = {
  validator: (_rule: unknown, value: number | null | undefined) => {
    if (value == null || value > 0) {
      return Promise.resolve();
    }

    return Promise.reject(new Error('Укажите сумму больше 0 ₽'));
  },
} as const;

export const PAYMENT_DAY_RULE = {
  type: 'integer',
  min: FIRST_PAYMENT_DAY,
  max: LAST_PAYMENT_DAY,
  message: 'Выберите день от 1 до 31',
} as const;

export const OPTIONAL_PAYMENT_DAY_RULE = {
  ...PAYMENT_DAY_RULE,
  min: UNSPECIFIED_PAYMENT_DAY,
} as const;
