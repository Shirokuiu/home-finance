import { Checkbox, Flex, InputNumber, Alert } from 'antd';
import { AppModal } from 'src/shared/components/AppModal';
import { AppButton } from 'src/shared/components/AppButton';
import { money, toRubles } from 'src/shared/planning/helpers';
import { useAllocation } from '../hooks/useAllocation';
import type { AllocationModalProps } from '../types/types';

function AllocationModal(props: AllocationModalProps) {
  const { onClose, free } = props;
  const { items, total, change, toggle, confirm } = useAllocation(props);
  return (
    <AppModal
      open
      title="Пополнить категории"
      onCancel={onClose}
      footer={[
        <AppButton key="cancel" onClick={onClose}>
          Отмена
        </AppButton>,
        <AppButton key="submit" color="primary" disabled={!total || total > free} onClick={confirm}>
          Пополнить
        </AppButton>,
      ]}
    >
      <div className="planning-module__dialog">
        <strong>Нераспределённые средства — {money(free)}</strong>
        {items.map((item) => (
          <Flex key={item.key} align="center" justify="space-between" wrap gap={8}>
            <Checkbox checked={item.included} onChange={() => toggle(item.key)}>
              {item.name} · по плану осталось {money(item.remaining)}
            </Checkbox>
            <InputNumber
              style={{ width: 130 }}
              aria-label={`Пополнить: ${item.name}`}
              disabled={!item.included}
              value={toRubles(item.amount)}
              min={0}
              precision={2}
              decimalSeparator=","
              placeholder="0,00"
              onChange={(value) => change({ key: item.key, value })}
            />
          </Flex>
        ))}
        <strong>Итого — {money(total)}</strong>
        <span>Остаток после пополнения — {money(free - total)}</span>
        {total > free && <Alert type="error" title="Недостаточно нераспределённых средств" />}
      </div>
    </AppModal>
  );
}
export default AllocationModal;
