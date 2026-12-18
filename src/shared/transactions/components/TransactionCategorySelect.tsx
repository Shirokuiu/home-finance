import { Flex } from 'antd';
import { useMemo } from 'react';
import { ReceiptIcon, WalletIcon } from 'src/assets/img';
import { AppTableCategoryCellDefault } from 'src/shared/components/AppTable';
import { AppSelect } from 'src/shared/components/AppSelect';
import { TransactionAmountType } from 'src/shared/constants';
import { getTransactionCategoryOptions } from 'src/shared/transactions/helpers';
import type { TransactionCategorySelectProps } from 'src/shared/transactions/types';

function TransactionCategorySelect({
  categories,
  value,
  onChange,
  id,
  label,
  className,
  error,
  describedBy,
  disabled,
  disableOpenOnArrowDown,
  onOpenChange,
}: TransactionCategorySelectProps) {
  const selected = useMemo(
    () => categories.find((category) => category.id === value),
    [categories, value],
  );
  const options = useMemo(() => getTransactionCategoryOptions(categories), [categories]);
  const SelectedIcon = selected?.type === TransactionAmountType.Income ? WalletIcon : ReceiptIcon;

  return (
    <AppTableCategoryCellDefault icon={selected ? <SelectedIcon width={20} height={20} /> : null}>
      <AppSelect
        id={id}
        aria-label={label}
        aria-invalid={error}
        aria-describedby={describedBy}
        className={className}
        value={value}
        disabled={disabled}
        disableOpenOnArrowDown={disableOpenOnArrowDown}
        onChange={onChange}
        onOpenChange={onOpenChange}
        placeholder="Начните вводить название категории"
        options={options}
        optionRender={({ data, label: optionLabel }) => {
          const Icon = data.type === TransactionAmountType.Income ? WalletIcon : ReceiptIcon;

          return (
            <Flex align="center" gap={8}>
              <Icon />
              {optionLabel}
            </Flex>
          );
        }}
        showSearch={{ optionFilterProp: 'label' }}
        status={error ? 'error' : undefined}
        popupMatchSelectWidth={false}
      />
    </AppTableCategoryCellDefault>
  );
}

export default TransactionCategorySelect;
