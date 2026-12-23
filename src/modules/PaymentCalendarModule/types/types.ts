import type { Dayjs } from 'dayjs';
import type { FinancialPeriod, PaymentStatus, PaymentObligation } from 'src/shared/planning/types';

export type PaymentCalendarModuleProps = { payments: PaymentStatus[]; period: FinancialPeriod };
export type ObligationFormProps = {
  period: FinancialPeriod;
  obligation?: PaymentObligation;
  onClose: () => void;
};
export type ObligationDraft = {
  accountId: string;
  minimum?: number;
  grace?: number;
  paid?: number;
  dueDate?: Dayjs;
  graceDate?: Dayjs;
};
