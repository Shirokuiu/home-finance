import { STRATEGY_OPTIONS } from 'src/shared/planning/constants';
import { validateMoney } from 'src/modules/AccountFormModule/helpers';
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
  const form = Form.useFormInstance<CategoryDraft>();
  const enabled = Form.useWatch('participates', form);
  const strategy = Form.useWatch('strategy', { form, preserve: true }) ?? 'target';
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
      <Form.Item name="participates" valuePropName="checked">
        <Checkbox>Участвует в ежемесячном планировании</Checkbox>
      </Form.Item>
      {enabled && (
        <>
          <div className="category-form__grid">
            <Form.Item
              name="strategy"
              label="Стратегия пополнения"
              rules={[{ required: true, message: 'Выберите стратегию' }]}
            >
              <AppSelect options={STRATEGY_OPTIONS} placeholder="Выберите стратегию" />
            </Form.Item>
            {strategy !== 'manual' && (
              <Form.Item
                name="allocationAmount"
                label={strategy === 'target' ? 'Целевая сумма, ₽' : 'Ежемесячное пополнение, ₽'}
                rules={[
                  { required: true, message: 'Введите сумму' },
                  POSITIVE_AMOUNT_RULE,
                  { validator: validateMoney },
                ]}
              >
                <InputNumber
                  decimalSeparator=","
                  placeholder="0,00"
                  className="category-form__control"
                />
              </Form.Item>
            )}
          </div>
          <Form.Item name="carryPositive" valuePropName="checked">
            <Checkbox>Переносить положительный остаток на следующий месяц</Checkbox>
          </Form.Item>
          <Form.Item name="carryNegative" valuePropName="checked">
            <Checkbox>Переносить перерасход на следующий месяц</Checkbox>
          </Form.Item>
        </>
      )}
    </fieldset>
  );
}

export default ExpenseCategoryFields;
