import { Form, Input, Segmented } from 'antd';
import CreditCategoryFields from 'src/modules/CategoryFormModule/components/CreditCategoryFields';
import ExpenseCategoryFields from 'src/modules/CategoryFormModule/components/ExpenseCategoryFields';
import IncomeCategoryFields from 'src/modules/CategoryFormModule/components/IncomeCategoryFields';
import { CATEGORY_TYPE_OPTIONS } from 'src/modules/CategoryFormModule/constants';
import { useCategoryForm } from 'src/modules/CategoryFormModule/hooks/useCategoryForm';
import type { CategoryDraft, CategoryFormProps } from 'src/modules/CategoryFormModule/types';
import { TransactionAmountType } from 'src/shared/constants';

function CategoryForm({ formId, session, onSave }: CategoryFormProps) {
  const {
    form,
    initialDraft,
    type,
    hasBudget,
    hasSchedule,
    isEditing,
    namePlaceholder,
    handleSubmit,
  } = useCategoryForm({ session, onSave });

  return (
    <Form<CategoryDraft>
      className="category-form"
      form={form}
      name={formId}
      layout="vertical"
      labelWrap
      initialValues={initialDraft}
      onFinish={handleSubmit}
      scrollToFirstError={{ focus: true }}
    >
      <Form.Item<CategoryDraft>
        name="type"
        label="Тип категории"
        rules={[{ required: true, message: 'Выберите тип категории' }]}
      >
        <Segmented
          aria-label="Тип категории"
          block
          options={CATEGORY_TYPE_OPTIONS}
          disabled={isEditing}
        />
      </Form.Item>

      <Form.Item<CategoryDraft>
        name="name"
        label="Название категории"
        rules={[{ required: true, whitespace: true, message: 'Введите название категории' }]}
      >
        <Input placeholder={namePlaceholder} />
      </Form.Item>

      <Form.Item<CategoryDraft> name="description" label="Описание">
        <Input.TextArea placeholder="Введите описание категории" rows={2} />
      </Form.Item>

      {type === TransactionAmountType.Expense && <ExpenseCategoryFields hasBudget={hasBudget} />}
      {type === TransactionAmountType.Income && <IncomeCategoryFields hasSchedule={hasSchedule} />}
      {type === TransactionAmountType.Credit && <CreditCategoryFields />}
    </Form>
  );
}

export default CategoryForm;
