import { type SelectProps } from 'antd';

export const CATEGORY_OPTIONS: SelectProps['options'] = [
  {
    label: 'Все категории',
    value: 'CATEGORIES_ALL',
  },
  {
    label: 'Еда',
    value: 'CATEGORIES_FOOD',
  },
  {
    label: 'Развлечения',
    value: 'CATEGORIES_FUN',
  },
  {
    label: 'Квартплата',
    value: 'CATEGORIES_UTILITIES',
  },
  {
    label: 'Очень длинная категория Очень длинная категория Очень длинная категория',
    value: 'TEST',
  },
] as const;
