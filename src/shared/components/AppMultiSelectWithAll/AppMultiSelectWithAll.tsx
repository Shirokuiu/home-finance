import { type AppMultiSelectWithAllProps } from 'src/shared/components/AppMultiSelectWithAll/types/types';
import { useMultiSelectWithAll } from 'src/shared/components/AppMultiSelectWithAll/hooks';
import AppSelect from 'src/shared/components/AppSelect/AppSelect';
import AppMultiSelectWithAllMaxTagPlaceholder from 'src/shared/components/AppMultiSelectWithAll/components/AppMultiSelectWithAllMaxTagPlaceholder/AppMultiSelectWithAllMaxTagPlaceholder';

import './AppMultiSelectWithAll.scss';

function AppMultiSelectWithAll<T extends string | number>({
  allValue,
  defaultValues,
  onChange,
  selectOptions,
}: AppMultiSelectWithAllProps<T>) {
  const { selectedValues, options, handleChange } = useMultiSelectWithAll({
    allValue,
    defaultValues,
    options: selectOptions,
  });

  return (
    <AppSelect
      className="app-multi-select-with-all__option-select"
      mode="multiple"
      value={selectedValues}
      size="large"
      options={options}
      showSearch={false}
      allowClear
      maxTagCount="responsive"
      maxTagPlaceholder={(omittedValues) => (
        <AppMultiSelectWithAllMaxTagPlaceholder omittedValues={omittedValues} />
      )}
      popupMatchSelectWidth={400}
      onChange={(next) => {
        const values = handleChange(next);
        onChange?.(values);
      }}
    />
  );
}

export default AppMultiSelectWithAll;
