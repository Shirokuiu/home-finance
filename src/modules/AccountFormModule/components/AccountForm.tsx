import { Form, Input, Segmented } from 'antd';
import { TYPE_OPTIONS } from '../constants';
import { useAccountForm } from '../hooks/useAccountForm';
import type { AccountDraft, AccountFormProps } from '../types';
import DebitCardForm from './DebitCardForm';
import CreditCardForm from './CreditCardForm';
import SavingsAccountForm from './SavingsAccountForm';

function AccountForm({ formId, session, onSave }: AccountFormProps) {
  const { form, type, initialValues, handleSubmit, activeKeys, setActiveKeys, showErrors } =
    useAccountForm({ session, onSave });

  return (
    <Form<AccountDraft>
      name={formId}
      className="account-form"
      layout="vertical"
      labelWrap
      form={form}
      initialValues={initialValues}
      onFinish={handleSubmit}
      onFinishFailed={showErrors}
    >
      <Form.Item name="type">
        <Segmented
          block
          aria-label="Тип счёта"
          disabled={session.mode === 'edit'}
          options={[...TYPE_OPTIONS]}
        />
      </Form.Item>
      <Form.Item
        name="name"
        label="Название счёта"
        rules={[{ required: true, whitespace: true, message: 'Введите название счёта' }]}
      >
        <Input />
      </Form.Item>
      {type === 'DEBIT_CARD' && <DebitCardForm />}
      {type === 'CREDIT_CARD' && (
        <CreditCardForm activeKeys={activeKeys} onChange={setActiveKeys} />
      )}
      {type === 'SAVINGS_ACCOUNT' && (
        <SavingsAccountForm activeKeys={activeKeys} onChange={setActiveKeys} />
      )}
      {type !== 'CREDIT_CARD' && (
        <Form.Item name="description" label="Описание">
          <Input.TextArea rows={2} />
        </Form.Item>
      )}
    </Form>
  );
}
export default AccountForm;
