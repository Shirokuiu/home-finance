import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';

dayjs.extend(customParseFormat);

export const parseTransactionDate = ({
  date,
  format = TRANSACTION_DATES.Storage,
}: {
  date: string;
  format?: string;
}) => dayjs(date, format, true);
