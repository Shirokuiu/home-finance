import { useId } from 'react';
import { AppModal } from 'src/shared/components/AppModal';
import { AppButton } from 'src/shared/components/AppButton';
import AccountForm from './components/AccountForm';
import { FORM_WIDTH } from './constants';
import type { AccountFormModuleProps } from './types';
import './AccountFormModule.scss';

function AccountFormModule({ session, onClose, onSave }: AccountFormModuleProps) {
  const editing = session?.mode === 'edit';
  const formId = useId();

  return (
    <AppModal
      className="account-form-modal"
      centered
      destroyOnHidden
      open={Boolean(session)}
      title={editing ? 'Редактирование счёта' : 'Добавление счёта'}
      width={FORM_WIDTH}
      onCancel={onClose}
      footer={[
        <AppButton key="cancel" onClick={onClose}>
          Отмена
        </AppButton>,
        <AppButton key="submit" color="primary" htmlType="submit" form={formId}>
          {editing ? 'Сохранить' : 'Добавить'}
        </AppButton>,
      ]}
    >
      {session && <AccountForm session={session} formId={formId} onSave={onSave} />}
    </AppModal>
  );
}
export default AccountFormModule;
