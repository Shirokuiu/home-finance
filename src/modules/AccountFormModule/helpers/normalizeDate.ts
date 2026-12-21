import type { Dayjs } from 'dayjs';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';

export const normalizeDate = (date: Dayjs | null) => date?.format(TRANSACTION_DATES.Storage);
