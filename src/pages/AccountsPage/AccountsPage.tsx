import { PlusOutlined } from '@ant-design/icons';
import { Flex } from 'antd';
import { ACCOUNT_TYPE_OPTIONS, ALL_ACCOUNT_TYPES } from 'src/pages/AccountsPage/constants';
import { AppButton } from 'src/shared/components/AppButton';
import AppMultiSelectWithAll from 'src/shared/components/AppMultiSelectWithAll/AppMultiSelectWithAll';
import FiltersBar from 'src/shared/components/FiltersBar/FiltersBar';

import './AccountsPage.scss';

function AccountsPage() {
  return (
    <div className="accounts-page layout-panel">
      <Flex justify="space-between" className="accounts-page__title">
        <h2 className="tp-reset tp-18-20-600">Счета</h2>
        <AppButton color="primary" icon={<PlusOutlined aria-hidden="true" />} size="large" disabled>
          Добавить
        </AppButton>
      </Flex>
      <FiltersBar className="accounts-page__filters">
        <AppMultiSelectWithAll
          allValue={ALL_ACCOUNT_TYPES}
          defaultValues={[ALL_ACCOUNT_TYPES]}
          selectOptions={ACCOUNT_TYPE_OPTIONS}
        />
      </FiltersBar>
    </div>
  );
}

export default AccountsPage;
