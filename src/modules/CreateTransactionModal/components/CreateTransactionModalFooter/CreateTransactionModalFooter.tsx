import { Flex } from 'antd';
import type { CreateTransactionModalFooterProps } from 'src/modules/CreateTransactionModal/types';
import { AppButton } from 'src/shared/components/AppButton';

function CreateTransactionModalFooter({
  mode,
  count,
  saving,
  onCancel,
  onSave,
  onSaveAndAdd,
}: CreateTransactionModalFooterProps) {
  return (
    <Flex justify="flex-end" wrap gap={7}>
      <AppButton size="medium" disabled={saving} onClick={onCancel}>
        Отмена
      </AppButton>
      <AppButton color="primary" size="medium" loading={saving} onClick={onSave}>
        {mode === 'bulk' ? `Сохранить все (${count})` : 'Сохранить'}
      </AppButton>
      {mode === 'single' && (
        <AppButton color="secondary" size="medium" disabled={saving} onClick={onSaveAndAdd}>
          Сохранить и добавить ещё
        </AppButton>
      )}
    </Flex>
  );
}

export default CreateTransactionModalFooter;
