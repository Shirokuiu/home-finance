import { useMemo } from 'react';
import { getTransactionAccountOptions } from 'src/shared/transactions/helpers';
import { PlusOutlined } from '@ant-design/icons';
import { Form } from 'antd';
import BulkTransactionsSummary from 'src/modules/CreateTransactionModal/components/BulkTransactionsSummary';
import BulkTransactionsTable from 'src/modules/CreateTransactionModal/components/BulkTransactionsTable';
import TransactionDateInput from 'src/modules/CreateTransactionModal/components/TransactionDateInput';
import type { BulkTransactionFormProps } from 'src/modules/CreateTransactionModal/types';
import { AppButton } from 'src/shared/components/AppButton';
import { AppSelect } from 'src/shared/components/AppSelect';

function BulkTransactionForm({
  accounts,
  bulk,
  categories,
  onPopupChange,
}: BulkTransactionFormProps) {
  const accountGroups = useMemo(() => getTransactionAccountOptions(accounts), [accounts]);

  return (
    <>
      <Form component={false} layout="vertical">
        <div className="create-transaction-modal__bulk-controls">
          <Form.Item label="Дата для новых строк" htmlFor="bulk-date">
            <TransactionDateInput
              id="bulk-date"
              value={bulk.defaultDate}
              onChange={bulk.setDefaultDate}
              onOpenChange={onPopupChange}
            />
          </Form.Item>
          <Form.Item>
            <AppButton
              onClick={bulk.applyDateToAll}
              disabled={!bulk.defaultDate || !bulk.rows.length}
            >
              Применить дату ко всем
            </AppButton>
          </Form.Item>
          <Form.Item label="Счёт для новых строк" htmlFor="bulk-account">
            <AppSelect
              placeholder="Выберите счёт"
              id="bulk-account"
              className="create-transaction-modal__control"
              value={bulk.defaultAccountId}
              options={accountGroups}
              popupMatchSelectWidth={false}
              onChange={bulk.setDefaultAccountId}
              onOpenChange={onPopupChange}
            />
          </Form.Item>
          <Form.Item>
            <AppButton
              onClick={bulk.applyAccountToAll}
              disabled={!bulk.defaultAccountId || !bulk.rows.length}
            >
              Применить счёт ко всем
            </AppButton>
          </Form.Item>
        </div>
      </Form>
      <BulkTransactionsTable
        accountGroups={accountGroups}
        categories={categories}
        rows={bulk.rows}
        rowErrors={bulk.rowErrors}
        onChange={bulk.onChange}
        onRemove={bulk.onRemove}
        onPopupChange={onPopupChange}
      />
      <div className="create-transaction-modal__bulk-footer">
        <AppButton icon={<PlusOutlined aria-hidden="true" />} onClick={bulk.addRow}>
          Добавить строку
        </AppButton>
        <BulkTransactionsSummary accounts={accounts} ready={bulk.ready} />
      </div>
    </>
  );
}

export default BulkTransactionForm;
