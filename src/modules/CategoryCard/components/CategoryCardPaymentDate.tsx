import { PAYMENT_DATE_FORMATTER } from 'src/modules/CategoryCard/constants';
import type { CategoryCardPaymentDateProps } from 'src/modules/CategoryCard/types/types';
import { MONTH_END_PAYMENT_OPTION } from 'src/shared/constants';

function CategoryCardPaymentDate({ date, day }: CategoryCardPaymentDateProps) {
  if (date) {
    return <time dateTime={date}>{PAYMENT_DATE_FORMATTER.format(new Date(date))}</time>;
  }

  if (day === MONTH_END_PAYMENT_OPTION.value) {
    return <>{MONTH_END_PAYMENT_OPTION.label}</>;
  }

  return day === undefined ? null : <>{day}-е число</>;
}

export default CategoryCardPaymentDate;
