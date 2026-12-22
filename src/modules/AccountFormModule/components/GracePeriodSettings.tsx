import { Form, InputNumber, DatePicker } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import { AppSelect } from 'src/shared/components/AppSelect';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import { DAY_RULE, GRACE_OPTIONS, MONEY_RULES } from '../constants';
import { getDateProps, normalizeDate, normalizeNumber } from '../helpers';

function GracePeriodSettings() {
  const mode = Form.useWatch(['grace', 'mode']);
  const current = mode === 'statement' || mode === 'first';
  return (
    <>
      <Form.Item name={['grace', 'mode']} label="Тип льготного периода">
        <AppSelect
          placeholder="Выберите тип льготного периода"
          allowClear
          options={[...GRACE_OPTIONS]}
        />
      </Form.Item>
      <div className="account-form__grid">
        {(current || mode === 'purchase') && (
          <Form.Item
            name={['grace', 'days']}
            normalize={normalizeNumber}
            label="Максимальный льготный период, дней"
            rules={[{ type: 'integer', min: 1, message: 'Введите целое число больше нуля' }]}
          >
            <InputNumber placeholder="Например, 55" />
          </Form.Item>
        )}
        {mode === 'statement' && (
          <Form.Item
            name={['grace', 'statementDay']}
            normalize={normalizeNumber}
            label="День формирования выписки"
            rules={[DAY_RULE]}
          >
            <InputNumber placeholder="От 1 до 31" />
          </Form.Item>
        )}
        {current && (
          <>
            <Form.Item
              name={['grace', 'endDate']}
              label="Дата окончания текущего льготного периода"
              getValueProps={getDateProps}
              normalize={normalizeDate}
            >
              <DatePicker locale={ruRU.DatePicker} format={TRANSACTION_DATES.Display} />
            </Form.Item>
            <Form.Item
              name={['grace', 'repayment']}
              normalize={normalizeNumber}
              label="Сумма для сохранения льготного периода, ₽"
              rules={[...MONEY_RULES]}
            >
              <InputNumber placeholder="0,00" decimalSeparator="," />
            </Form.Item>
          </>
        )}
      </div>
    </>
  );
}
export default GracePeriodSettings;
