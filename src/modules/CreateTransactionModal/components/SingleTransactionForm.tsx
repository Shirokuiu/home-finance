import { Form, Input } from 'antd';
import TransactionAmountInput from 'src/modules/CreateTransactionModal/components/TransactionAmountInput';
import TransactionDateInput from 'src/modules/CreateTransactionModal/components/TransactionDateInput';
import { TRANSACTION_TYPE_LABELS } from 'src/modules/CreateTransactionModal/constants';
import type { SingleTransactionFormProps } from 'src/modules/CreateTransactionModal/types';
import { AppSelect } from 'src/shared/components/AppSelect';
import TransactionCategorySelect from 'src/shared/transactions/components/TransactionCategorySelect';
import { ACCOUNT_OPTIONS } from 'src/shared/transactions/constants';

function SingleTransactionForm({
  categories,
  draft,
  errors,
  onChange,
  onPopupChange,
  amountRef,
}: SingleTransactionFormProps) {
  const type = categories.find(({ id }) => id === draft.categoryId)?.type;

  return (
    <Form component={false} layout="vertical">
      <Form.Item
        label="Категория"
        htmlFor="transaction-category"
        required
        validateStatus={errors.categoryId ? 'error' : undefined}
        help={errors.categoryId}
      >
        <TransactionCategorySelect
          id="transaction-category"
          className="create-transaction-modal__control"
          categories={categories}
          value={draft.categoryId}
          error={Boolean(errors.categoryId)}
          onChange={(categoryId) => onChange({ categoryId })}
          onOpenChange={onPopupChange}
        />
      </Form.Item>
      <div className="create-transaction-modal__row">
        <Form.Item label="Тип" htmlFor="transaction-type">
          <Input
            id="transaction-type"
            readOnly
            value={type ? TRANSACTION_TYPE_LABELS[type] : '—'}
          />
        </Form.Item>
        <Form.Item
          label="Сумма, ₽"
          htmlFor="transaction-amount"
          required
          validateStatus={errors.amount ? 'error' : undefined}
          help={errors.amount}
        >
          <TransactionAmountInput
            id="transaction-amount"
            value={draft.amount}
            type={type}
            error={Boolean(errors.amount)}
            onChange={(amount) => onChange({ amount })}
            inputRef={amountRef}
          />
        </Form.Item>
        <Form.Item
          label="Дата"
          htmlFor="transaction-date"
          required
          validateStatus={errors.date ? 'error' : undefined}
          help={errors.date}
        >
          <TransactionDateInput
            id="transaction-date"
            value={draft.date}
            error={Boolean(errors.date)}
            onChange={(date) => onChange({ date })}
            onOpenChange={onPopupChange}
          />
        </Form.Item>
      </div>
      <Form.Item
        label="Счёт"
        htmlFor="transaction-account"
        required
        validateStatus={errors.accountId ? 'error' : undefined}
        help={errors.accountId}
      >
        <AppSelect
          id="transaction-account"
          className="create-transaction-modal__control"
          value={draft.accountId}
          options={ACCOUNT_OPTIONS}
          onChange={(accountId: string) => onChange({ accountId })}
          onOpenChange={onPopupChange}
        />
      </Form.Item>
      <Form.Item label="Описание" htmlFor="transaction-description">
        <Input.TextArea
          id="transaction-description"
          autoSize={{ minRows: 2 }}
          value={draft.description}
          onChange={(event) => onChange({ description: event.target.value })}
        />
      </Form.Item>
    </Form>
  );
}

export default SingleTransactionForm;
