import TransferForm from 'src/modules/CreateTransferModal/components/TransferForm';
import { Segmented } from 'antd';
import BulkTransactionForm from 'src/modules/CreateTransactionModal/components/BulkTransactionForm';
import CreateTransactionModalFooter from 'src/modules/CreateTransactionModal/components/CreateTransactionModalFooter/CreateTransactionModalFooter';
import SingleTransactionForm from 'src/modules/CreateTransactionModal/components/SingleTransactionForm';
import {
  TRANSACTION_FORM_MODES,
  TRANSACTION_FORM_WIDTHS,
} from 'src/modules/CreateTransactionModal/constants';
import type { CreateTransactionModalModuleProps } from 'src/modules/CreateTransactionModal/types';
import { AppModal } from 'src/shared/components/AppModal';

import './create-transaction-modal.scss';

function CreateTransactionModalModule({ categories, form }: CreateTransactionModalModuleProps) {
  return (
    <AppModal
      className="create-transaction-modal"
      destroyOnHidden
      open={form.open}
      width={TRANSACTION_FORM_WIDTHS[form.mode]}
      onCancel={form.closeForm}
      footer={
        form.mode === 'transfer' ? null : (
          <CreateTransactionModalFooter
            mode={form.mode}
            count={form.bulk.ready.length}
            saving={form.saving}
            onCancel={form.closeForm}
            onSave={() => {
              void form.save();
            }}
            onSaveAndAdd={() => {
              void form.save(true);
            }}
          />
        )
      }
      title="Добавление транзакций"
    >
      <Segmented
        className="create-transaction-modal__mode"
        aria-label="Режим добавления транзакций"
        block
        options={TRANSACTION_FORM_MODES}
        value={form.mode}
        onChange={form.selectMode}
      />
      {(form.mode === 'transfer' || form.transferDirty) && (
        <div hidden={form.mode !== 'transfer'}>
          <TransferForm
            onCancel={form.closeForm}
            beforeSave={form.beforeTransfer}
            onDirty={form.markTransferDirty}
            onClose={form.finishTransfer}
          />
        </div>
      )}
      <form onSubmit={(event) => event.preventDefault()} onKeyDownCapture={form.handleKeyDown}>
        {form.mode === 'single' && (
          <SingleTransactionForm
            accounts={form.accounts}
            categories={categories}
            draft={form.single}
            errors={form.singleErrors}
            onChange={form.changeSingle}
            onPopupChange={form.setPopupOpen}
            amountRef={form.amountRef}
          />
        )}
        {form.mode === 'bulk' && (
          <BulkTransactionForm
            accounts={form.accounts}
            categories={categories}
            bulk={form.bulk}
            onPopupChange={form.setPopupOpen}
          />
        )}
      </form>
    </AppModal>
  );
}

export default CreateTransactionModalModule;
