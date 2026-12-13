import { Form } from 'antd';
import { CATEGORY_NAME_PLACEHOLDERS } from 'src/modules/CategoryFormModule/constants';
import { getCategoryDraft, getCategoryValues } from 'src/modules/CategoryFormModule/helpers';
import type { CategoryDraft, UseCategoryFormProps } from 'src/modules/CategoryFormModule/types';

export const useCategoryForm = ({ session, onSave }: UseCategoryFormProps) => {
  const isEditing = session.mode === 'edit';
  const initialDraft = getCategoryDraft(isEditing ? session.category.values : undefined);
  const [form] = Form.useForm<CategoryDraft>();
  const type = Form.useWatch('type', form) ?? initialDraft.type;
  const hasBudget = Form.useWatch('hasBudget', { form, preserve: true }) ?? initialDraft.hasBudget;
  const hasSchedule =
    Form.useWatch('hasSchedule', { form, preserve: true }) ?? initialDraft.hasSchedule;

  const handleSubmit = (submitted: CategoryDraft) => {
    const values = getCategoryValues(submitted);

    if (values) {
      onSave(values);
    }
  };

  return {
    form,
    initialDraft,
    type,
    hasBudget,
    hasSchedule,
    isEditing,
    namePlaceholder: CATEGORY_NAME_PLACEHOLDERS[type],
    handleSubmit,
  };
};
