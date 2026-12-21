import { PercentageOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { RUB_FORMATTER } from 'src/modules/CategoryCard/constants';
import type { SavingsAccountCardProps } from 'src/modules/AccountCard/types/types';
import AccountCardDetails from 'src/modules/AccountCard/components/AccountCardDetails';

function SavingsAccountCard({ balance, rate, interest }: SavingsAccountCardProps) {
  return (
    <AccountCardDetails
      amount={balance}
      stats={[
        {
          icon: <PercentageOutlined />,
          label: 'Годовая ставка',
          value: rate == null ? '—' : `${rate}%`,
        },
        {
          icon: <ArrowDownOutlined />,
          label: 'Начисленные проценты',
          value: RUB_FORMATTER.format(interest),
        },
      ]}
    />
  );
}
export default SavingsAccountCard;
