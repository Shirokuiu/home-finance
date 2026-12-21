import { Form, InputNumber, DatePicker } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import { AppSelect } from 'src/shared/components/AppSelect';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import { PAYMENT_OPTIONS, MONEY_RULES } from '../constants';
import { getDateProps, normalizeDate, normalizeNumber } from '../helpers';

function MinimumPaymentSettings() {
  const method = Form.useWatch(['payment', 'method']);
  return (
    <>
      <Form.Item name={['payment', 'method']} label="Способ расчёта">
        <AppSelect placeholder="Выберите способ расчёта" options={[...PAYMENT_OPTIONS]} />
      </Form.Item>
      <div className="account-form__grid">
        {method === 'percent' && (
          <>
            <Form.Item
              name={['payment', 'percent']}
              normalize={normalizeNumber}
              label="Процент от задолженности, %"
              rules={[{ type: 'number', min: 0, max: 100, message: 'Введите процент от 0 до 100' }]}
            >
              <InputNumber placeholder="От 0 до 100" decimalSeparator="," />
            </Form.Item>
            <Form.Item
              name={['payment', 'threshold']}
              normalize={normalizeNumber}
              label="Минимальный порог платежа, ₽"
              rules={[...MONEY_RULES]}
            >
              <InputNumber placeholder="0,00" decimalSeparator="," />
            </Form.Item>
          </>
        )}
        {method === 'fixed' && (
          <Form.Item
            name={['payment', 'fixedAmount']}
            normalize={normalizeNumber}
            label="Фиксированная сумма платежа, ₽"
            rules={[...MONEY_RULES]}
          >
            <InputNumber placeholder="0,00" decimalSeparator="," />
          </Form.Item>
        )}
        <Form.Item
          name={['payment', 'nextAmount']}
          normalize={normalizeNumber}
          label="Ближайший минимальный платёж, ₽"
          rules={[...MONEY_RULES]}
        >
          <InputNumber placeholder="0,00" decimalSeparator="," />
        </Form.Item>
        <Form.Item
          name={['payment', 'dueDate']}
          label="Дата ближайшего платежа"
          getValueProps={getDateProps}
          normalize={normalizeDate}
        >
          <DatePicker locale={ruRU.DatePicker} format={TRANSACTION_DATES.Display} />
        </Form.Item>
      </div>
    </>
  );
}
export default MinimumPaymentSettings;
