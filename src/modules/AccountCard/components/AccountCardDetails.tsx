import { Progress } from 'antd';
import { CATEGORY_CARD_PROGRESS_SIZE, RUB_FORMATTER } from 'src/modules/CategoryCard/constants';
import { PERCENT_FORMATTER } from 'src/modules/AccountCard/constants';
import type { AccountCardDetailsProps } from 'src/modules/AccountCard/types/types';

function AccountCardDetails({
  amount,
  label = 'Текущий баланс',
  progress,
  stats,
}: AccountCardDetailsProps) {
  return (
    <>
      <div className="account-card-module__details">
        {label}
        <strong className="account-card-module__amount">{RUB_FORMATTER.format(amount)}</strong>
        {progress !== undefined && (
          <div className="account-card-module__progress">
            <Progress
              aria-label="Использовано кредитного лимита"
              percent={progress}
              showInfo={false}
              status="normal"
              strokeColor="var(--category-card-accent)"
              railColor="var(--account-glass)"
              size={CATEGORY_CARD_PROGRESS_SIZE}
            />
            <strong>{PERCENT_FORMATTER.format(progress)}%</strong>
          </div>
        )}
      </div>
      <dl className="account-card-module__stats">
        {stats.map(({ icon, value, label: caption }) => (
          <div key={caption} className="account-card-module__stat">
            <dt>
              {icon}
              {caption}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
export default AccountCardDetails;
