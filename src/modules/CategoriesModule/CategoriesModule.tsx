import { Flex } from 'antd';
import CategoriesAdd from 'src/pages/CategoriesPage/components/CategoriesAdd/CategoriesAdd';
import FiltersBar from 'src/shared/components/FiltersBar/FiltersBar';
import AppMultiSelectWithAll from 'src/shared/components/AppMultiSelectWithAll/AppMultiSelectWithAll';
import { DEFAULT_PERIOD_OPTIONS, PeriodOptionsValues } from 'src/shared/constants';
import AppSelect from 'src/shared/components/AppSelect/AppSelect';
import {
  CATEGORY_TRANSACTION_AMOUNT_TYPE_ALL,
  TRANSACTION_TYPE_OPTIONS,
} from 'src/modules/CategoriesModule/constants';

import './CategoriesModule.scss';

function CategoriesModule() {
  return (
    <div className="categories-module layout-panel">
      <Flex justify="space-between" className="categories-module__title">
        <h2 className="tp-reset tp-18-20-600">Категории</h2>
        <CategoriesAdd />
      </Flex>
      <FiltersBar className="categories-module__filters">
        <AppMultiSelectWithAll
          allValue={CATEGORY_TRANSACTION_AMOUNT_TYPE_ALL}
          defaultValues={[CATEGORY_TRANSACTION_AMOUNT_TYPE_ALL]}
          selectOptions={TRANSACTION_TYPE_OPTIONS}
        />
        <AppSelect
          size="large"
          options={DEFAULT_PERIOD_OPTIONS}
          defaultValue={PeriodOptionsValues.Month}
        />
      </FiltersBar>
    </div>
  );
}

export default CategoriesModule;
