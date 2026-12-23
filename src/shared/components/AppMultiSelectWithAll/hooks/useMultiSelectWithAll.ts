import { useState } from 'react';
import { type UseMultiSelectWithAllProps } from 'src/shared/components/AppMultiSelectWithAll/types/types';

export const useMultiSelectWithAll = <T extends string | number>({
  allValue,
  defaultValues = [],
  options,
}: UseMultiSelectWithAllProps<T>) => {
  const [selectedValues, setSelectedValues] = useState<T[]>(() =>
    defaultValues.includes(allValue) ? [allValue] : [...defaultValues],
  );

  const handleChange = (next: T[]) => {
    const hasAll = next.includes(allValue);
    const reset =
      next.length === 0 || (hasAll && (!selectedValues.includes(allValue) || next.length === 1));
    const selected = next.filter((value) => value !== allValue);
    const values = reset || !selected.length ? [allValue] : selected;
    setSelectedValues(values);
    return values;
  };

  return {
    selectedValues,
    options,
    handleChange,
  };
};
