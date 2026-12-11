import { type SelectProps } from 'antd';

export const SIGN_CAPTURE_GROUP_INDEX = 1;

export const AmountRegex = {
  Sign: /^\s*([+-])/,
  Digits: /\D/g,
  LeadingZeroes: /^0+(?=\d)/,
  Thousands: /\B(?=(\d{3})+(?!\d))/g,
};

export const DateInputFormatConfig = {
  Format: 'dd.MM.yyyy',
  Regex: {
    SeparatorNormalize: /,/g,
    SeparatorSpacesNormalize: /\s*\.\s*/g,
    FullDate: /^(\d{2})\.(\d{2})\.(\d{4})$/,
    DayMonth: /^(\d{2})\.(\d{2})$/,
    DayOnly: /^(\d{2})$/,
    DayYearWithoutMonth: /^(\d{2})\.\.(\d{4})$/,
  },
  GroupIndex: {
    Day: 1,
    Month: 2,
    Year: 3,
    YearWithoutMonth: 2,
  },
} as const;

export const CATEGORY_TABLE_OPTIONS: SelectProps['options'] = [
  {
    label: 'Еда',
    value: 'CATEGORIES_FOOD',
  },
  {
    label: 'Развлечения',
    value: 'CATEGORIES_FUN',
  },
  {
    label: 'Очень длинная категория Очень длинная категория Очень длинная категория',
    value: 'TEST',
  },
] as const;

export const CategoryValues = {
  All: 'CATEGORIES_ALL',
  Food: 'CATEGORIES_FOOD',
  Fun: 'CATEGORIES_FUN',
  Utilities: 'CATEGORIES_UTILITIES',
  Test: 'CATEGORIES_TEST',
} as const;

export const CATEGORY_OPTIONS: SelectProps['options'] = [
  {
    label: 'Все категории',
    value: CategoryValues.All,
  },
  {
    label: 'Еда',
    value: CategoryValues.Food,
  },
  {
    label: 'Развлечения',
    value: CategoryValues.Fun,
  },
  {
    label: 'Квартплата',
    value: CategoryValues.Utilities,
  },
  {
    label: 'Очень длинная категория Очень длинная категория Очень длинная категория',
    value: CategoryValues.Test,
  },
] as const;
