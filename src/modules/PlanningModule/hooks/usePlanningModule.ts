import dayjs from 'dayjs';
import { useState } from 'react';
import { useAppSelector } from 'src/shared/hooks';
import { getPlanningOverview } from 'src/shared/planning/helpers';
import { PERIOD_FORMAT } from 'src/shared/planning/constants';
import type { Amounts } from 'src/shared/planning/types';
import { selectAccounts } from 'src/store/slices/accountsSlice/selectors';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';

export const usePlanningModule = () => {
  const [month, setMonth] = useState(() => dayjs().startOf('month'));
  const [draft, setDraft] = useState<Amounts>({});
  const period = month.format(PERIOD_FORMAT);
  const planning = useAppSelector((state) => state.planning);
  const accounts = useAppSelector(selectAccounts);
  const categories = useAppSelector((state) => state.categories);
  const transactions = useAppSelector((state) => state.transactions);
  const overview = getPlanningOverview({
    accounts,
    categories,
    planning,
    transactions,
    period,
    today: dayjs().format(TRANSACTION_DATES.Storage),
    draft,
  });
  const changeMonth = (value: dayjs.Dayjs | null) => {
    if (!value) return;
    setMonth(value.startOf('month'));
    setDraft({});
  };
  return {
    period,
    month,
    changeMonth,
    ...overview,
    setDraft,
  };
};
