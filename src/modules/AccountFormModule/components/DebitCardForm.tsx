import { Form, Input, InputNumber } from 'antd';
import { CARD_RULE, MONEY_RULES, REQUIRED_AMOUNT } from '../constants';

function DebitCardForm() {
  return (
    <div className="account-form__grid">
      <Form.Item
        name="balance"
        label="Начальный баланс, ₽"
        rules={[REQUIRED_AMOUNT, ...MONEY_RULES]}
      >
        <InputNumber decimalSeparator="," />
      </Form.Item>
      <Form.Item name="lastFour" label="Последние 4 цифры карты" rules={[CARD_RULE]}>
        <Input inputMode="numeric" />
      </Form.Item>
    </div>
  );
}
export default DebitCardForm;
