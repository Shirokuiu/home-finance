import type { Transfer, PaymentStatus } from 'src/shared/planning/types';
import type { Dayjs } from 'dayjs';

export type TransferDraft = {
  from: string;
  to: string;
  amount: number;
  date: Dayjs;
  description?: string;
  obligationId?: string;
};
export type CreateTransferModalProps = {
  transfer?: Transfer;
  payment?: PaymentStatus;
  onClose: () => void;
};
export type TransferFormProps = CreateTransferModalProps & {
  onCancel?: () => void;
  onDirty?: () => void;
  beforeSave?: () => Promise<boolean>;
};
