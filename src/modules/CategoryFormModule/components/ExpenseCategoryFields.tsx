import { Checkbox, Form, InputNumber } from 'antd';
import {
  BUDGET_PERIOD_OPTIONS,
  POSITIVE_AMOUNT_RULE,
} from 'src/modules/CategoryFormModule/constants';
import type {
  CategoryDraft,
  ExpenseCategoryFieldsProps,
} from 'src/modules/CategoryFormModule/types';
import AppSelect from 'src/shared/components/AppSelect/AppSelect';

function ExpenseCategoryFields({ hasBudget }: ExpenseCategoryFieldsProps) {
  return (
    <fieldset className="category-form__fields">
      <legend className="category-form__section-title tp-reset tp-18-20-600">
        Параметры бюджета
      </legend>
      <Form.Item<CategoryDraft> name="hasBudget" valuePropName="checked">
        <Checkbox>Установить лимит расходов</Checkbox>
      </Form.Item>
      {hasBudget && (
        <div className="category-form__grid">
          <Form.Item<CategoryDraft>
            name="limit"
            label="Лимит расходов, ₽"
            rules={[{ required: true, message: 'Введите лимит расходов' }, POSITIVE_AMOUNT_RULE]}
          >
            <InputNumber placeholder="0,00" className="category-form__control" />
          </Form.Item>
          <Form.Item<CategoryDraft>
            name="period"
            label="Период"
            rules={[{ required: true, message: 'Выберите период' }]}
          >
            <AppSelect
              placeholder="Выберите период"
              className="category-form__control"
              options={BUDGET_PERIOD_OPTIONS}
            />
          </Form.Item>
        </div>
      )}
    </fieldset>
  );
}

export default ExpenseCategoryFields;
