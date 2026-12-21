import { PlusOutlined } from '@ant-design/icons';
import { Flex } from 'antd';

import { AppButton } from 'src/shared/components/AppButton';
import AppAutocomplete from 'src/shared/components/AppAutocomplete/AppAutocomplete';
import AppSelect from 'src/shared/components/AppSelect/AppSelect';
import AccountCardModule from 'src/modules/AccountCard/AccountCardModule';
import { useAccountsModule } from 'src/modules/AccountsModule/hooks/useAccountsModule';
import './AccountsModule.scss';

function AccountsModule() {
  const { groups, setSearch, selectedValues, options, handleChange } = useAccountsModule();

  return (
    <div className="accounts-module layout-panel">
      <Flex justify="space-between" className="accounts-module__title">
        <h2 className="tp-reset tp-18-20-600">Счета</h2>
        <AppButton color="primary" icon={<PlusOutlined aria-hidden="true" />} size="large" disabled>
          Добавить
        </AppButton>
      </Flex>

      <div className="accounts-module__filters">
        <AppAutocomplete onChange={(event) => setSearch(event.target.value)} />
        <AppSelect
          aria-label="Тип счёта"
          mode="multiple"
          size="large"
          options={options}
          value={selectedValues}
          onChange={handleChange}
          allowClear
          maxTagCount="responsive"
          showSearch={false}
        />
      </div>
      <div className="accounts-module__groups">
        {groups.map(({ value, label, cards }) => (
          <section className="accounts-module__group" key={value}>
            <h3 className="accounts-module__group-title tp-reset tp-18-20-600">{label}</h3>
            <div className="accounts-module__cards">
              {cards.map((account) => (
                <AccountCardModule key={account.id} account={account} />
              ))}
            </div>
          </section>
        ))}
        {groups.length === 0 && <p role="status">Счета не найдены</p>}
      </div>
    </div>
  );
}
export default AccountsModule;
