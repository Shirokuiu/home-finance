import dayjs from 'dayjs';
import { PERIOD_FORMAT } from 'src/shared/planning/constants';
import type { PlanningState } from 'src/shared/planning/types';

export const INITIAL_PLANNING: PlanningState = {
  plans: {},
  allocations: [],
  transfers: [],
  opening: {
    period: dayjs().subtract(1, 'month').format(PERIOD_FORMAT),
    balances: {
      home: 1800000,
      groceries: 600000,
      transport: -250000,
      health: 200000,
      holiday: 3500000,
      clothes: 1200000,
    },
  },
  obligations: [
    {
      id: 'platinum-jan',
      accountId: 'tinkoff-credit-1',
      kind: 'card',
      minimum: 210000,
      dueDate: '2027-01-10',
      grace: 3500000,
      graceDate: '2027-01-10',
      paid: 0,
    },
    {
      id: 'ozon-jan',
      accountId: 'ozon-credit',
      kind: 'card',
      minimum: 140000,
      dueDate: '2027-01-24',
      grace: 2500000,
      graceDate: '2027-01-24',
      paid: 0,
    },
    {
      id: 'consumer-payment',
      accountId: 'consumer-loan',
      kind: 'loan',
      minimum: 1250000,
      dueDate: dayjs().date(25).format('YYYY-MM-DD'),
      grace: 0,
      paid: 0,
    },
  ],
};
