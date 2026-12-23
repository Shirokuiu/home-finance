import { Alert, DatePicker, Flex, Form, Input, InputNumber } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import { AppSelect } from 'src/shared/components/AppSelect';
import { AppButton } from 'src/shared/components/AppButton';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import { POSITIVE_AMOUNT_RULE } from 'src/modules/CategoryFormModule/constants';
import { validateMoney } from 'src/modules/AccountFormModule/helpers';
import { useTransfer } from '../hooks/useTransfer';
import type { TransferFormProps, TransferDraft } from '../types';
import '../CreateTransferModal.scss';

function TransferForm(props: TransferFormProps) {
  const { form, initial, credit, sources, targets, obligations, submit, error, setError } =
    useTransfer(props);
  return (
    <Form<TransferDraft>
      className="transfer-form"
      layout="vertical"
      form={form}
      initialValues={initial}
      onFinish={submit}
      onValuesChange={() => {
        setError('');
        props.onDirty?.();
      }}
    >
      <Form.Item
        name="from"
        label="Счёт отправления"
        rules={[{ required: true, message: 'Выберите счёт отправления' }]}
      >
        <AppSelect popupMatchSelectWidth={false} options={sources} placeholder="Выберите счёт" />
      </Form.Item>
      <Form.Item
        name="to"
        label="Счёт получения"
        rules={[{ required: true, message: 'Выберите счёт получения' }]}
        extra={credit ? 'Погашение задолженности по кредитной карте' : undefined}
      >
        <AppSelect
          disabled={Boolean(props.payment)}
          popupMatchSelectWidth={false}
          options={targets}
          placeholder="Выберите счёт"
          onChange={() => form.setFieldValue('obligationId', undefined)}
        />
      </Form.Item>
      {credit && obligations.length > 0 && (
        <Form.Item name="obligationId" label="Обязательство">
          <AppSelect
            options={obligations}
            disabled={Boolean(props.payment)}
            allowClear
            placeholder="Без привязки к обязательству"
          />
        </Form.Item>
      )}
      <div className="transfer-form__grid">
        <Form.Item
          name="amount"
          label="Сумма, ₽"
          rules={[
            { required: true, message: 'Введите сумму' },
            POSITIVE_AMOUNT_RULE,
            { validator: validateMoney },
          ]}
        >
          <InputNumber decimalSeparator="," placeholder="0,00" />
        </Form.Item>
        <Form.Item
          name="date"
          label="Дата перевода"
          rules={[{ required: true, message: 'Укажите дату' }]}
        >
          <DatePicker format={TRANSACTION_DATES.Display} locale={ruRU.DatePicker} />
        </Form.Item>
      </div>
      <Form.Item name="description" label="Описание">
        <Input.TextArea rows={2} placeholder="Введите описание перевода" />
      </Form.Item>
      {error && <Alert type="error" title={error} />}
      <Flex justify="flex-end" gap={8}>
        <AppButton onClick={props.onCancel ?? props.onClose}>Отмена</AppButton>
        <AppButton color="primary" htmlType="submit">
          {props.transfer ? 'Сохранить' : 'Перевести'}
        </AppButton>
      </Flex>
    </Form>
  );
}
export default TransferForm;
