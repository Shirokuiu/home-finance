import { getAccountLabel } from 'src/shared/accounts/helpers';
import { Button, Dropdown } from 'antd';
import { EllipsisOutlined } from '@ant-design/icons';
import { ACCOUNT_CARD_VARIANTS, MENU_ITEMS } from 'src/modules/AccountCard/constants';
import type { AccountCardModuleProps } from 'src/modules/AccountCard/types/types';
import DebitCard from 'src/modules/AccountCard/components/DebitCard';
import CreditCard from 'src/modules/AccountCard/components/CreditCard';
import SavingsAccountCard from 'src/modules/AccountCard/components/SavingsAccountCard';

import './AccountCardModule.scss';

function AccountCardModule({ account, onEdit }: AccountCardModuleProps) {
  const label = getAccountLabel(account);
  const { Icon, tone, badge } = ACCOUNT_CARD_VARIANTS[account.type];

  return (
    <article className="account-card-module" data-tone={tone}>
      <header className="account-card-module__header">
        <span className="account-card-module__icon" aria-hidden="true">
          <Icon />
        </span>
        <div className="account-card-module__heading">
          <h4 className="account-card-module__title" title={label}>
            {label}
          </h4>
          <span className="account-card-module__badge">{badge}</span>
        </div>
        <Dropdown
          menu={{
            items: MENU_ITEMS,
            onClick: ({ key }) => {
              if (key === 'edit') onEdit(account);
            },
          }}
          placement="bottomRight"
          trigger={['click']}
        >
          <Button
            className="account-card-module__menu-button"
            size="small"
            icon={<EllipsisOutlined />}
            aria-label={`Действия для счёта «${label}»`}
            aria-haspopup="menu"
          />
        </Dropdown>
      </header>
      {account.type === 'DEBIT_CARD' && (
        <DebitCard balance={account.balance} income={account.income} expenses={account.expenses} />
      )}
      {account.type === 'CREDIT_CARD' && (
        <CreditCard
          creditLimit={account.creditLimit}
          debt={account.debt}
          ownFunds={account.ownFunds}
        />
      )}
      {account.type === 'SAVINGS_ACCOUNT' && (
        <SavingsAccountCard
          balance={account.balance}
          rate={account.rate}
          interest={account.interest}
        />
      )}
    </article>
  );
}
export default AccountCardModule;
