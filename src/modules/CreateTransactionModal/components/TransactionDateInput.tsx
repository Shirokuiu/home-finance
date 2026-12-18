import { DatePicker } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import 'dayjs/locale/ru';
import type { TransactionDateInputProps } from 'src/modules/CreateTransactionModal/types';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import { parseTransactionDate } from 'src/shared/transactions/helpers';
import { useMemo } from 'react';

function TransactionDateInput({
  id,
  label,
  value,
  onChange,
  error,
  describedBy,
  onOpenChange,
}: TransactionDateInputProps) {
  const date = useMemo(() => parseTransactionDate({ date: value }), [value]);

  return (
    <DatePicker
      id={id}
      aria-label={label}
      aria-invalid={error}
      aria-describedby={describedBy}
      className="create-transaction-modal__control"
      locale={ruRU.DatePicker}
      format={TRANSACTION_DATES.Display}
      value={date.isValid() ? date : null}
      status={error ? 'error' : undefined}
      onChange={(next) => onChange(next?.format(TRANSACTION_DATES.Storage) ?? '')}
      onOpenChange={onOpenChange}
    />
  );
}

export default TransactionDateInput;
