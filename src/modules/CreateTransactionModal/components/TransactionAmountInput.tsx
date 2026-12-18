import { InputNumber } from 'antd';
import type { TransactionAmountInputProps } from 'src/modules/CreateTransactionModal/types';
import { AmountTypeColorMap } from 'src/shared/components/AppTable/constants';

function TransactionAmountInput({
  id,
  label,
  value,
  onChange,
  type,
  error,
  describedBy,
  inputRef,
}: TransactionAmountInputProps) {
  const colorClass = type ? AmountTypeColorMap[type] : undefined;

  return (
    <InputNumber<string>
      id={id}
      ref={inputRef}
      aria-label={label}
      aria-invalid={error}
      aria-describedby={describedBy}
      className="create-transaction-modal__control"
      classNames={{ input: colorClass }}
      status={error ? 'error' : undefined}
      inputMode="decimal"
      placeholder="0,00"
      stringMode
      controls={false}
      keyboard={false}
      changeOnBlur={false}
      value={value || null}
      parser={(input) => (input ?? '').replace(/\s/g, '').replace(',', '.')}
      formatter={(amount, { userTyping, input }) =>
        userTyping ? input : String(amount ?? '').replace('.', ',')
      }
      onInput={onChange}
    />
  );
}

export default TransactionAmountInput;
