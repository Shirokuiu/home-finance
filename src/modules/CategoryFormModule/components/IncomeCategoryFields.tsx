import { Checkbox, Form, InputNumber } from 'antd';
import {
  NON_NEGATIVE_AMOUNT_RULE,
  OPTIONAL_PAYMENT_DAY_OPTIONS,
  OPTIONAL_PAYMENT_DAY_RULE,
} from 'src/modules/CategoryFormModule/constants';
import type {
  CategoryDraft,
  IncomeCategoryFieldsProps,
} from 'src/modules/CategoryFormModule/types';
import AppSelect from 'src/shared/components/AppSelect/AppSelect';

function IncomeCategoryFields({ hasSchedule }: IncomeCategoryFieldsProps) {
  return (
    <fieldset className="category-form__fields">
      <legend className="category-form__section-title tp-reset tp-18-20-600">
        Параметры доходов
      </legend>
      <Form.Item<CategoryDraft>
        name="monthlyIncome"
        label="Планируемый доход за месяц, ₽"
        rules={[NON_NEGATIVE_AMOUNT_RULE]}
      >
        <InputNumber placeholder="0,00" className="category-form__control" />
      </Form.Item>
      <Form.Item<CategoryDraft> name="hasSchedule" valuePropName="checked">
        <Checkbox>Указать график поступлений</Checkbox>
      </Form.Item>
      {hasSchedule && (
        <div className="category-form__grid">
          <Form.Item<CategoryDraft>
            name="advanceDay"
            label="День аванса"
            rules={[OPTIONAL_PAYMENT_DAY_RULE]}
          >
            <AppSelect
              placeholder="Выберите день аванса"
              className="category-form__control"
              options={OPTIONAL_PAYMENT_DAY_OPTIONS}
            />
          </Form.Item>
          <Form.Item<CategoryDraft>
            name="settlementDay"
            label="День расчёта"
            rules={[OPTIONAL_PAYMENT_DAY_RULE]}
          >
            <AppSelect
              placeholder="Выберите день расчёта"
              className="category-form__control"
              options={OPTIONAL_PAYMENT_DAY_OPTIONS}
            />
          </Form.Item>
        </div>
      )}
    </fieldset>
  );
}

export default IncomeCategoryFields;
