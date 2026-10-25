import { useCategoriesSelect } from 'src/shared/components/AppCategorySelect/hooks';
import AppSelect from 'src/shared/components/AppSelect/AppSelect';
import { CATEGORY_OPTIONS } from 'src/shared/components/AppCategorySelect/constants';
import AppCategorySelectMaxTagPlaceholder from 'src/shared/components/AppCategorySelect/components/AppCategorySelectMaxTagPlaceholder/AppCategorySelectMaxTagPlaceholder';

import './AppCategorySelect.scss';

function AppCategorySelect() {
  const { selectedCategories, options, handleCategoriesChange } = useCategoriesSelect({
    defaultCategories: ['CATEGORIES_ALL'],
    options: CATEGORY_OPTIONS,
  });

  return (
    <AppSelect
      className="app-category-select__option-select"
      mode="multiple"
      value={selectedCategories}
      size="large"
      options={options}
      defaultValue="CATEGORIES_ALL"
      showSearch={false}
      allowClear
      maxTagCount="responsive"
      maxTagPlaceholder={(omittedValues) => (
        <AppCategorySelectMaxTagPlaceholder omittedValues={omittedValues} />
      )}
      popupMatchSelectWidth={400}
      onChange={handleCategoriesChange}
    />
  );
}

export default AppCategorySelect;
