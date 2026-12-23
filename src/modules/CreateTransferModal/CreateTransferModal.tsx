import { AppModal } from 'src/shared/components/AppModal';
import TransferForm from './components/TransferForm';
import type { CreateTransferModalProps } from './types';

function CreateTransferModal({ transfer, payment, onClose }: CreateTransferModalProps) {
  return (
    <AppModal
      open
      onCancel={onClose}
      footer={null}
      title={transfer ? 'Редактирование перевода' : 'Погашение обязательства'}
    >
      <TransferForm transfer={transfer} payment={payment} onClose={onClose} />
    </AppModal>
  );
}
export default CreateTransferModal;
