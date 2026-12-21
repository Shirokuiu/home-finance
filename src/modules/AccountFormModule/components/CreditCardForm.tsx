import { Collapse, Form, Input, InputNumber } from 'antd';
import { POSITIVE_AMOUNT_RULE } from 'src/modules/CategoryFormModule/constants';
import { RUB_FORMATTER } from 'src/modules/CategoryCard/constants';
import { getCreditDetails } from 'src/shared/accounts/helpers';
import { CARD_RULE, MONEY_RULES, REQUIRED_AMOUNT } from '../constants';
import type { AccountDraft, SettingsProps } from '../types';
import GracePeriodSettings from './GracePeriodSettings';
import MinimumPaymentSettings from './MinimumPaymentSettings';

function CreditCardForm({ activeKeys, onChange }: SettingsProps) {
  const form = Form.useFormInstance<AccountDraft>();
  const creditLimit = Form.useWatch('creditLimit', form);
  const debt = Form.useWatch('debt', form);
  const ownFunds = Form.useWatch('ownFunds', form);
  const { available } = getCreditDetails({
    creditLimit: creditLimit ?? 0,
    debt: debt ?? 0,
    ownFunds: ownFunds ?? 0,
  });

  return (
    <>
      <div className="account-form__grid">
        <Form.Item name="lastFour" label="Последние 4 цифры карты" rules={[CARD_RULE]}>
          <Input inputMode="numeric" />
        </Form.Item>
        <Form.Item
          name="creditLimit"
          label="Кредитный лимит, ₽"
          rules={[REQUIRED_AMOUNT, POSITIVE_AMOUNT_RULE, ...MONEY_RULES]}
          validateFirst
        >
          <InputNumber decimalSeparator="," />
        </Form.Item>
        <Form.Item
          name="debt"
          label="Текущая задолженность, ₽"
          rules={[REQUIRED_AMOUNT, ...MONEY_RULES]}
        >
          <InputNumber decimalSeparator="," />
        </Form.Item>
        <Form.Item name="ownFunds" label="Собственные средства, ₽" rules={[...MONEY_RULES]}>
          <InputNumber decimalSeparator="," />
        </Form.Item>
      </div>
      <div className="account-form__available">
        Доступно средств <output>{RUB_FORMATTER.format(available)}</output>
      </div>
      <Collapse
        activeKey={activeKeys}
        onChange={onChange}
        items={[
          {
            key: 'grace',
            label: 'Льготный период',
            forceRender: true,
            children: <GracePeriodSettings />,
          },
          {
            key: 'payment',
            label: 'Минимальный платёж',
            forceRender: true,
            children: <MinimumPaymentSettings />,
          },
          {
            key: 'description',
            label: 'Дополнительная информация',
            forceRender: true,
            children: (
              <Form.Item label="Описание счёта" name="description">
                <Input.TextArea rows={2} />
              </Form.Item>
            ),
          },
        ]}
      />
    </>
  );
}
export default CreditCardForm;
