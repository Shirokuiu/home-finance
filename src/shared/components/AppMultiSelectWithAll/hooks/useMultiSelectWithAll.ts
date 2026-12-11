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
    setSelectedValues((previous) => {
      const hasAll = next.includes(allValue);
      const hadAll = previous.includes(allValue);

      if (next.length === 0 || (hasAll && (!hadAll || next.length === 1))) {
        return [allValue];
      }

      const withoutAll = next.filter((value) => value !== allValue);

      return withoutAll.length > 0 ? withoutAll : [allValue];
    });
  };

  return {
    selectedValues,
    options,
    handleChange,
  };
};
