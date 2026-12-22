import { normalizeNumber } from '../helpers';
import { Collapse, Form, InputNumber } from 'antd';
import { AppSelect } from 'src/shared/components/AppSelect';
import {
  DAY_RULE,
  FREQUENCY_OPTIONS,
  INTEREST_OPTIONS,
  MONEY_RULES,
  REQUIRED_AMOUNT,
} from '../constants';
import type { SettingsProps } from '../types';

function SavingsAccountForm({ activeKeys, onChange }: SettingsProps) {
  const frequency = Form.useWatch(['accrual', 'frequency']);
  return (
    <>
      <div className="account-form__grid">
        <Form.Item
          name="balance"
          label="Начальный баланс, ₽"
          rules={[REQUIRED_AMOUNT, ...MONEY_RULES]}
        >
          <InputNumber placeholder="0,00" decimalSeparator="," />
        </Form.Item>
        <Form.Item
          name="rate"
          label="Годовая процентная ставка, %"
          rules={[{ type: 'number', min: 0, message: 'Ставка не может быть отрицательной' }]}
        >
          <InputNumber placeholder="Например, 12,5" decimalSeparator="," />
        </Form.Item>
      </div>
      <Collapse
        activeKey={activeKeys}
        onChange={onChange}
        items={[
          {
            key: 'accrual',
            label: 'Начисление процентов',
            forceRender: true,
            children: (
              <>
                <Form.Item name={['accrual', 'method']} label="Способ начисления процентов">
                  <AppSelect
                    placeholder="Выберите способ начисления"
                    allowClear
                    options={[...INTEREST_OPTIONS]}
                  />
                </Form.Item>
                <div className="account-form__grid">
                  <Form.Item
                    name={['accrual', 'frequency']}
                    label="Периодичность выплаты процентов"
                  >
                    <AppSelect
                      placeholder="Выберите периодичность"
                      allowClear
                      options={[...FREQUENCY_OPTIONS]}
                    />
                  </Form.Item>
                  {frequency && frequency !== 'daily' && (
                    <Form.Item
                      name={['accrual', 'paymentDay']}
                      normalize={normalizeNumber}
                      label="День выплаты процентов"
                      rules={[DAY_RULE]}
                    >
                      <InputNumber placeholder="От 1 до 31" />
                    </Form.Item>
                  )}
                  <Form.Item
                    name="interest"
                    label="Ранее полученные проценты, ₽"
                    rules={[...MONEY_RULES]}
                  >
                    <InputNumber placeholder="0,00" decimalSeparator="," />
                  </Form.Item>
                </div>
              </>
            ),
          },
        ]}
      />
    </>
  );
}
export default SavingsAccountForm;
