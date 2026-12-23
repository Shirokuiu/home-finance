import { useState } from 'react';
import { Flex } from 'antd';
import TransactionsTable from 'src/modules/TransactionsModule/components/TransactionsTable/TransactionsTable';
import TransactionsAdd from 'src/modules/TransactionsModule/components/TransactionsAdd/TransactionsAdd';
import FiltersBar from 'src/shared/components/FiltersBar/FiltersBar';
import AppSelect from 'src/shared/components/AppSelect/AppSelect';
import AppMultiSelectWithAll from 'src/shared/components/AppMultiSelectWithAll/AppMultiSelectWithAll';
import { DEFAULT_PERIOD_OPTIONS } from 'src/shared/constants';
import { ALL_TRANSACTION_CATEGORIES } from 'src/modules/TransactionsModule/constants';

import { useTransactionCategoryFilters } from 'src/modules/TransactionsModule/hooks/useTransactionCategoryFilters';

import './transactions-module.scss';

function TransactionsModule() {
  const [filters, setFilters] = useState<string[]>([ALL_TRANSACTION_CATEGORIES]);
  const categoryOptions = useTransactionCategoryFilters();

  return (
    <div className="transactions-module layout-panel">
      <Flex justify="space-between" className="transactions-module__row-top">
        <h2 className="tp-reset tp-18-20-600 transactions-module__title">Транзакции</h2>
        <TransactionsAdd />
      </Flex>
      <FiltersBar className="transactions-module__filters">
        <AppMultiSelectWithAll
          onChange={setFilters}
          allValue={ALL_TRANSACTION_CATEGORIES}
          defaultValues={[ALL_TRANSACTION_CATEGORIES]}
          selectOptions={categoryOptions}
        />
        <AppSelect
          size="large"
          options={DEFAULT_PERIOD_OPTIONS}
          defaultValue="PERIOD_CURRENT_YEAR"
        />
      </FiltersBar>
      <TransactionsTable filters={filters} />
    </div>
  );
}

export default TransactionsModule;
