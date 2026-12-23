import { Alert, DatePicker, Form, InputNumber } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import { AppSelect } from 'src/shared/components/AppSelect';
import { AppButton } from 'src/shared/components/AppButton';
import { AppModal } from 'src/shared/components/AppModal';
import { money } from 'src/shared/planning/helpers';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import { MONEY_RULES } from 'src/modules/AccountFormModule/constants';
import { useObligationForm } from '../hooks/useObligationForm';
import type { ObligationFormProps, ObligationDraft } from '../types/types';
import './ObligationForm.scss';

function ObligationForm(props: ObligationFormProps) {
  const { form, initial, linked, isLoan, options, submit, error } = useObligationForm(props);
  return (
    <AppModal
      open
      title={props.obligation ? 'Редактирование обязательства' : 'Добавление обязательства'}
      onCancel={props.onClose}
      footer={[
        <AppButton key="cancel" onClick={props.onClose}>
          Отмена
        </AppButton>,
        <AppButton color="primary" key="save" onClick={() => form.submit()}>
          Сохранить
        </AppButton>,
      ]}
    >
      <Form<ObligationDraft>
        layout="vertical"
        className="obligation-form"
        form={form}
        initialValues={initial}
        onFinish={submit}
        labelWrap
      >
        <Form.Item
          name="accountId"
          label="Кредитная карта или кредит"
          rules={[{ required: true, message: 'Выберите карту или кредит' }]}
        >
          <AppSelect
            options={options}
            disabled={linked > 0}
            placeholder="Выберите карту или кредит"
          />
        </Form.Item>
        <div className="obligation-form__grid">
          <Form.Item
            name="minimum"
            label={isLoan ? 'Сумма платежа, ₽' : 'Минимальный платёж, ₽'}
            rules={[...MONEY_RULES]}
          >
            <InputNumber decimalSeparator="," placeholder="0,00" />
          </Form.Item>
          <Form.Item name="dueDate" label="Дата платежа">
            <DatePicker locale={ruRU.DatePicker} format={TRANSACTION_DATES.Display} />
          </Form.Item>
          {!isLoan && (
            <>
              <Form.Item name="grace" label="Для сохранения льготы, ₽" rules={[...MONEY_RULES]}>
                <InputNumber decimalSeparator="," placeholder="0,00" />
              </Form.Item>
              <Form.Item name="graceDate" label="Окончание льготного периода">
                <DatePicker locale={ruRU.DatePicker} format={TRANSACTION_DATES.Display} />
              </Form.Item>
            </>
          )}
        </div>
        <Form.Item
          name="paid"
          label="Внесено вне приложения, ₽"
          rules={[...MONEY_RULES]}
          extra={
            linked > 0
              ? `Учтено переводами отдельно: ${money(linked)}`
              : 'Справочная сумма, не меняет баланс счёта'
          }
        >
          <InputNumber decimalSeparator="," placeholder="0,00" />
        </Form.Item>
        {error && <Alert type="error" title={error} />}
      </Form>
    </AppModal>
  );
}
export default ObligationForm;
