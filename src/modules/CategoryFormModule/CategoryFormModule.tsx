import { useId } from 'react';
import CategoryForm from 'src/modules/CategoryFormModule/components/CategoryForm';
import { CATEGORY_FORM_COPY, CATEGORY_FORM_WIDTH } from 'src/modules/CategoryFormModule/constants';
import type { CategoryFormModuleProps } from 'src/modules/CategoryFormModule/types';
import { AppButton } from 'src/shared/components/AppButton';
import { AppModal } from 'src/shared/components/AppModal';

import './CategoryFormModule.scss';

function CategoryFormModule({ session, onClose, onSave }: CategoryFormModuleProps) {
  const copy = CATEGORY_FORM_COPY[session?.mode ?? 'create'];
  const formId = useId();

  return (
    <AppModal
      className="category-form-modal"
      open={Boolean(session)}
      title={copy.title}
      width={CATEGORY_FORM_WIDTH}
      onCancel={onClose}
      footer={[
        <AppButton key="cancel" onClick={onClose}>
          Отмена
        </AppButton>,
        <AppButton key="save" color="primary" htmlType="submit" form={formId}>
          {copy.submit}
        </AppButton>,
      ]}
    >
      {session && (
        <>
          <p className="category-form__subtitle">{copy.subtitle}</p>
          <CategoryForm key={session.id} formId={formId} session={session} onSave={onSave} />
        </>
      )}
    </AppModal>
  );
}

export default CategoryFormModule;
