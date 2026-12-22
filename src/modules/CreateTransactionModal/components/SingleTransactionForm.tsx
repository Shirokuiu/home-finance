import { useMemo } from 'react';
import { getTransactionAccountOptions } from 'src/shared/transactions/helpers';
import { Form, Input } from 'antd';
import TransactionAmountInput from 'src/modules/CreateTransactionModal/components/TransactionAmountInput';
import TransactionDateInput from 'src/modules/CreateTransactionModal/components/TransactionDateInput';
import type { SingleTransactionFormProps } from 'src/modules/CreateTransactionModal/types';
import { AppSelect } from 'src/shared/components/AppSelect';
import TransactionCategorySelect from 'src/shared/transactions/components/TransactionCategorySelect';

function SingleTransactionForm({
  accounts,
  categories,
  draft,
  errors,
  onChange,
  onPopupChange,
  amountRef,
}: SingleTransactionFormProps) {
  const accountGroups = useMemo(() => getTransactionAccountOptions(accounts), [accounts]);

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
          placeholder="Выберите счёт"
          id="transaction-account"
          className="create-transaction-modal__control"
          value={draft.accountId}
          options={accountGroups}
          popupMatchSelectWidth={false}
          onChange={(accountId: string) => onChange({ accountId })}
          onOpenChange={onPopupChange}
        />
      </Form.Item>
      <Form.Item label="Описание" htmlFor="transaction-description">
        <Input.TextArea
          placeholder="Введите описание транзакции"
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
