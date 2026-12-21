import { Form, InputNumber } from 'antd';
import {
  NON_NEGATIVE_AMOUNT_RULE,
  CREDIT_PAYMENT_DAY_OPTIONS,
  CREDIT_PAYMENT_DAY_RULE,
  POSITIVE_AMOUNT_RULE,
} from 'src/modules/CategoryFormModule/constants';
import type { CategoryDraft } from 'src/modules/CategoryFormModule/types';
import AppSelect from 'src/shared/components/AppSelect/AppSelect';

function CreditCategoryFields() {
  return (
    <fieldset className="category-form__fields">
      <legend className="category-form__section-title tp-reset tp-18-20-600">
        Параметры кредита
      </legend>
      <div className="category-form__grid">
        <Form.Item<CategoryDraft>
          name="principal"
          label="Сумма кредита, ₽"
          rules={[{ required: true, message: 'Введите сумму кредита' }, POSITIVE_AMOUNT_RULE]}
        >
          <InputNumber placeholder="0,00" className="category-form__control" />
        </Form.Item>
        <Form.Item<CategoryDraft>
          name="repaidPrincipal"
          label="Погашено основного долга, ₽"
          dependencies={['principal']}
          rules={[
            NON_NEGATIVE_AMOUNT_RULE,
            ({ getFieldValue }) => ({
              validator: (_rule, repaid: number | null | undefined) => {
                const principal: CategoryDraft['principal'] = getFieldValue('principal');

                if (repaid == null || principal == null || repaid <= principal) {
                  return Promise.resolve();
                }

                return Promise.reject(
                  new Error('Погашенный долг не может превышать сумму кредита'),
                );
              },
            }),
          ]}
        >
          <InputNumber placeholder="0,00" className="category-form__control" />
        </Form.Item>
        <Form.Item<CategoryDraft>
          name="monthlyPayment"
          label="Ежемесячный платёж, ₽"
          rules={[{ required: true, message: 'Введите ежемесячный платёж' }, POSITIVE_AMOUNT_RULE]}
        >
          <InputNumber placeholder="0,00" className="category-form__control" />
        </Form.Item>
        <Form.Item<CategoryDraft>
          name="paymentDay"
          label="День платежа"
          rules={[{ required: true, message: 'Выберите день платежа' }, CREDIT_PAYMENT_DAY_RULE]}
        >
          <AppSelect
            placeholder="Выберите день платежа"
            className="category-form__control"
            options={CREDIT_PAYMENT_DAY_OPTIONS}
          />
        </Form.Item>
      </div>
    </fieldset>
  );
}

export default CreditCategoryFields;
