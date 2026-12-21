import { MinusCircleOutlined, CreditCardOutlined } from '@ant-design/icons';
import { getCreditDetails } from 'src/modules/AccountCard/helpers';
import { RUB_FORMATTER } from 'src/modules/CategoryCard/constants';
import type { CreditCardProps } from 'src/modules/AccountCard/types/types';
import AccountCardDetails from 'src/modules/AccountCard/components/AccountCardDetails';

function CreditCard({ creditLimit, debt, ownFunds }: CreditCardProps) {
  const { available, progress } = getCreditDetails({ creditLimit, debt, ownFunds });
  return (
    <AccountCardDetails
      amount={available}
      label="Доступно средств"
      progress={progress}
      stats={[
        {
          icon: <MinusCircleOutlined />,
          label: 'Задолженность',
          value: RUB_FORMATTER.format(debt),
        },
        {
          icon: <CreditCardOutlined />,
          label: 'Кредитный лимит',
          value: RUB_FORMATTER.format(creditLimit),
        },
      ]}
    />
  );
}
export default CreditCard;
