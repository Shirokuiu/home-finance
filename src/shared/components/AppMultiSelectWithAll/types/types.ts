import type { SelectProps } from 'antd/es/select';

export type UseMultiSelectWithAllProps<T extends string | number> = {
  allValue: T;
  defaultValues?: readonly T[];
  options: SelectProps['options'];
};

export type AppMultiSelectWithAllProps<T extends string | number> = Omit<
  UseMultiSelectWithAllProps<T>,
  'options'
> & {
  onChange?: (values: T[]) => void;
  selectOptions: SelectProps['options'];
};
