import dayjs from 'dayjs';
import { describe, expect, it } from 'vitest';
import { createMockStore } from 'src/testConfig';
import { planningSlice } from 'src/store/slices/planningSlice/planningSlice';
import { transactionsSlice } from 'src/store/slices/transactionsSlice/transactionsSlice';
import { selectTransactionTableRows } from 'src/store/slices/transactionsSlice/selectors';
import {
  getPlanningOverview,
  getMonthBudgets,
  getPayments,
  getReserve,
} from 'src/shared/planning/helpers';
import { PERIOD_FORMAT } from 'src/shared/planning/constants';
import type { CategoryRecord } from 'src/modules/CategoryFormModule/types';
import type { Transfer } from 'src/shared/planning/types';

const PERIOD = dayjs().format(PERIOD_FORMAT);
const NEXT = dayjs().add(1, 'month').format(PERIOD_FORMAT);
const TRANSFER = {
  id: 'transfer',
  from: 'debit',
  to: 'ozon-credit',
  amountKopecks: 140000,
  date: '2027-01-21',
  obligationId: 'ozon-jan',
} as const satisfies Transfer;
const { allocated, planSaved, transferSaved, transferDeleted, obligationSaved } =
  planningSlice.actions;
const { transactionsAdded, transactionUpdated, transactionRemovalChanged } =
  transactionsSlice.actions;

describe('Планирование', () => {
  it('резервирует долг без кредитных лимитов и плановых доходов, блокирует перераспределение', () => {
    const store = createMockStore();
    const overview = () =>
      getPlanningOverview({
        ...store.getState(),
        period: PERIOD,
        today: dayjs().format('YYYY-MM-DD'),
      });
    const { reserve, income, rows } = overview();
    expect(income).toBe(12000000);
    expect(reserve.own).toBe(59534000);
    expect(reserve.debt).toBe(7000000);
    expect(reserve.free).toBe(reserve.own - reserve.reserved - reserve.budget);
    store.dispatch(
      allocated(
        rows.map((row) => ({
          period: PERIOD,
          id: row.key,
          categoryId: row.key,
          amount: row.planned,
        })),
      ),
    );
    expect(overview().reserve.free).toBe(reserve.free - 8150000);
    store.dispatch(
      allocated([{ period: PERIOD, id: 'too-much', categoryId: 'home', amount: reserve.free }]),
    );
    expect(overview().reserve.free).toBe(reserve.free - 8150000);
    store.dispatch(
      transactionsAdded([
        {
          categoryId: 'salary',
          type: 'INCOME',
          accountId: 'debit',
          amountKopecks: 101,
          date: PERIOD + '-01',
        },
      ]),
    );
    expect(overview().reserve.free).toBe(reserve.free - 8150000 + 101);
    const deficit = getReserve({
      accounts: store.getState().accounts.filter((item) => item.type === 'CREDIT_CARD'),
      rows: [],
    });
    expect(deficit).toMatchObject({ own: 0, debt: 7000000, free: 0, deficit: 7000000 });
  });
  it('разделяет план и пополнения, учитывает перенос и копейки', () => {
    const store = createMockStore();
    const before = store.getState();
    const rows = getMonthBudgets({ ...before, period: PERIOD });
    expect(rows.map((item) => item.recommended)).toEqual([
      2700000, 2400000, 1250000, 300000, 1000000, 500000,
    ]);
    expect(rows.reduce((sum, row) => sum + row.planned, 0)).toEqual(8150000);
    store.dispatch(planSaved({ period: PERIOD, amounts: { home: 100050 } }));
    store.dispatch(
      allocated([{ categoryId: 'home', id: 'partial', amount: 50101, period: PERIOD }]),
    );
    const after = store.getState();
    expect(after.accounts).toEqual(before.accounts);
    expect(after.transactions).toEqual(before.transactions);
    expect(getMonthBudgets({ ...after, period: PERIOD })[0]).toMatchObject({
      planned: 100050,
      available: 1850101,
      funded: 50101,
    });
    expect(getMonthBudgets({ ...after, period: NEXT })[0]).toMatchObject({
      planned: 2649899,
      funded: 0,
      carried: 1850101,
    });
  });
  it('независимо переносит перерасход и положительный остаток, сохраняет ручной план', () => {
    const { planning } = createMockStore().getState();
    const categories: CategoryRecord[] = [
      {
        id: 'house',
        amount: 0,
        values: {
          type: 'EXPENSE',
          name: 'Дом',
          planning: { strategy: 'manual', amount: 0, carryNegative: true, carryPositive: false },
        },
      },
    ];
    const state = {
      categories,
      planning: {
        ...planning,
        allocations: [{ id: '1', amount: 100, period: PERIOD, categoryId: 'house' }],
        plans: { [NEXT]: { house: 500 } },
      },
    };
    expect(getMonthBudgets({ ...state, period: NEXT, transactions: [] })[0]).toMatchObject({
      carried: 0,
      recommended: 500,
    });
    expect(
      getMonthBudgets({
        ...state,
        period: NEXT,
        transactions: [
          {
            id: '2',
            accountId: 'debit',
            amountKopecks: 201,
            categoryId: 'house',
            date: PERIOD + '-01',
            type: 'EXPENSE',
          },
        ],
      })[0],
    ).toMatchObject({ carried: -101, available: -101 });
  });
  it('проводит покупки, правки и отмены один раз, переводы не попадают в расходы', () => {
    const store = createMockStore();
    const initial = store.getState();
    store.dispatch(
      transactionsAdded(
        ['debit', 'ozon-credit'].map((accountId) => ({
          accountId,
          type: 'EXPENSE',
          date: PERIOD + '-01',
          amountKopecks: 1234,
          categoryId: 'groceries',
        })),
      ),
    );
    const purchased = store.getState();
    expect(purchased.accounts.find((item) => item.id === 'debit')).toMatchObject({
      balance: 85407.66,
    });
    expect(purchased.accounts.find((item) => item.id === 'ozon-credit')).toMatchObject({
      debt: 35012.34,
    });
    expect(purchased.accounts.find((item) => item.id === 'ozon-savings')).toEqual(
      initial.accounts.find((item) => item.id === 'ozon-savings'),
    );
    expect(getMonthBudgets({ ...purchased, period: PERIOD })[1]).toMatchObject({
      spent: 2468,
      available: 597532,
    });
    const entry = purchased.transactions[0];
    store.dispatch(transactionUpdated({ ...entry, amountKopecks: 5000 }));
    store.dispatch(transactionRemovalChanged({ id: entry.id, removed: true }));
    expect(store.getState().accounts[0]).toEqual(initial.accounts[0]);
    store.dispatch(transferSaved(TRANSFER));
    const paid = store.getState();
    expect(paid.accounts.find((item) => item.id === 'ozon-credit')).toMatchObject({
      debt: 33612.34,
    });
    expect(getMonthBudgets({ ...paid, period: PERIOD })[1].spent).toBe(1234);
    expect(selectTransactionTableRows(paid).filter((row) => row.transfer)).toHaveLength(1);
    store.dispatch(transferSaved({ ...TRANSFER, amountKopecks: 200000, from: 'sber' }));
    expect(store.getState().accounts[0]).toEqual(initial.accounts[0]);
    expect(store.getState().accounts[1]).toMatchObject({ balance: 22500 });
    store.dispatch(transferDeleted(TRANSFER.id));
    expect(store.getState().accounts).toEqual(
      initial.accounts.map((item) =>
        item.id === 'ozon-credit' ? { ...item, debt: 35012.34 } : item,
      ),
    );
  });
  it('блокирует недопустимые переводы и не меняет собственные средства при внутреннем переводе', () => {
    const store = createMockStore();
    const initial = store.getState();
    const transfer = { ...TRANSFER, obligationId: undefined };
    for (const value of [
      { from: 'ozon-credit' },
      { from: 'tinkoff-credit-1' },
      { amountKopecks: 0 },
      { amountKopecks: 3500001 },
      { to: 'debit' },
      { from: 'sber', amountKopecks: 2450001 },
    ]) {
      store.dispatch(transferSaved({ ...transfer, ...value }));
    }
    expect(store.getState()).toEqual(initial);
    store.dispatch(transferSaved({ ...transfer, to: 'ozon-savings' }));
    expect(store.getState().accounts.at(-1)).toMatchObject({ balance: 151400 });
    expect(getReserve({ accounts: store.getState().accounts, rows: [] })).toEqual(
      getReserve({ accounts: initial.accounts, rows: [] }),
    );
  });
  it('учитывает только привязанные платежи, раздельные даты и просрочки', () => {
    const store = createMockStore();
    const payments = (period: string) =>
      getPayments({
        period,
        planning: store.getState().planning,
        names: new Map(),
        today: '2027-01-20',
      });
    expect(
      payments('2027-01')
        .filter((item) => item.kind === 'card')
        .reduce((n, item) => n + item.due, 0),
    ).toBe(6000000);
    store.dispatch(
      obligationSaved({
        id: 'extra',
        accountId: 'ozon-credit',
        kind: 'card',
        minimum: 20000,
        dueDate: '2027-01-18',
        grace: 40000,
        graceDate: '2027-02-02',
        paid: 0,
      }),
    );
    store.dispatch(transferSaved(TRANSFER));
    expect(payments('2027-01').find((item) => item.id === 'ozon-jan')).toMatchObject({
      status: 'Минимальный платёж внесён',
      remaining: 2360000,
    });
    expect(payments('2027-01').find((item) => item.id === 'extra')).toMatchObject({
      status: 'Просрочено',
      due: 20000,
      paid: 0,
    });
    expect(payments('2027-02').find((item) => item.id === 'extra')?.due).toBe(40000);
    store.dispatch(transferSaved({ ...TRANSFER, amountKopecks: 2500000 }));
    expect(payments('2027-01').find((item) => item.id === 'ozon-jan')?.status).toBe('Оплачено');
  });
});
