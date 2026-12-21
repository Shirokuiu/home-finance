import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons';
import { RUB_FORMATTER } from 'src/modules/CategoryCard/constants';
import type { DebitCardProps } from 'src/modules/AccountCard/types/types';
import AccountCardDetails from 'src/modules/AccountCard/components/AccountCardDetails';

function DebitCard({ balance, income, expenses }: DebitCardProps) {
  return (
    <AccountCardDetails
      amount={balance}
      stats={[
        {
          icon: <ArrowDownOutlined />,
          label: 'Поступления за месяц',
          value: RUB_FORMATTER.format(income),
        },
        {
          icon: <ArrowUpOutlined />,
          label: 'Расходы за месяц',
          value: RUB_FORMATTER.format(expenses),
        },
      ]}
    />
  );
}
export default DebitCard;
