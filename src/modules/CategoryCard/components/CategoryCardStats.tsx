import { CalendarOutlined, ProfileOutlined, WalletOutlined } from '@ant-design/icons';
import { PAYMENT_DATE_FORMATTER, RUB_FORMATTER } from 'src/modules/CategoryCard/constants';
import type { CategoryCardStatsProps } from 'src/modules/CategoryCard/types/types';
import { TransactionAmountType } from 'src/shared/constants';

function CategoryCardStats({
  type,
  incomePayments,
  nextPayment,
  formattedAverage,
  formattedDebt,
  formattedTransactionCount,
}: CategoryCardStatsProps) {
  if (type === TransactionAmountType.Expense) {
    return (
      <dl className="category-card-module__stats">
        <div className="category-card-module__stat">
          <ProfileOutlined aria-hidden="true" />
          <dt>Транзакции</dt>
          <dd>{formattedTransactionCount}</dd>
        </div>
        <div className="category-card-module__stat">
          <WalletOutlined aria-hidden="true" />
          <dt>Средний чек</dt>
          <dd>{formattedAverage}</dd>
        </div>
      </dl>
    );
  }

  if (type === TransactionAmountType.Credit) {
    return (
      <dl className="category-card-module__stats">
        <div className="category-card-module__stat">
          <WalletOutlined aria-hidden="true" />
          <dt>Остаток долга</dt>
          <dd>{formattedDebt}</dd>
        </div>
        {nextPayment && (
          <div className="category-card-module__stat">
            <CalendarOutlined aria-hidden="true" />
            <dt>
              Платёж{' '}
              <time dateTime={nextPayment.date}>
                {PAYMENT_DATE_FORMATTER.format(new Date(nextPayment.date))}
              </time>
            </dt>
            <dd>{RUB_FORMATTER.format(nextPayment.amount)}</dd>
          </div>
        )}
      </dl>
    );
  }

  if (!incomePayments?.length) {
    return null;
  }

  return (
    <dl className="category-card-module__stats">
      {incomePayments.map(({ label, date, amount: paymentAmount }) => {
        const paymentDate = (
          <time dateTime={date}>{PAYMENT_DATE_FORMATTER.format(new Date(date))}</time>
        );
        const hasAmount = paymentAmount !== undefined;

        return (
          <div className="category-card-module__stat" key={label}>
            <CalendarOutlined aria-hidden="true" />
            <dt>
              {label}
              {hasAmount && <> · {paymentDate}</>}
            </dt>
            <dd>{hasAmount ? RUB_FORMATTER.format(paymentAmount) : paymentDate}</dd>
          </div>
        );
      })}
    </dl>
  );
}

export default CategoryCardStats;
