import { selectAccountOptions } from 'src/store/slices/accountsSlice/selectors';
import { createMockStore } from 'src/testConfig';
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getCategoryActivity } from 'src/modules/CategoriesModule/helpers';
import type { CategoryRecord } from 'src/modules/CategoryFormModule/types';
import { validateTransactionDraft } from 'src/modules/CreateTransactionModal/helpers';
import { useTransactionForm } from 'src/modules/CreateTransactionModal/hooks/useTransactionForm';
import { TransactionAmountType } from 'src/shared/constants';
import {
  getTransactionAccountOptions,
  formatTransactionAmount,
  parseTransactionAmount,
} from 'src/shared/transactions/helpers';
import type { EntryCategory, Transaction } from 'src/shared/transactions/types';

const ACCOUNTS = selectAccountOptions(createMockStore().getState());
const CATEGORIES: EntryCategory[] = [
  { id: 'food', name: 'Еда', type: TransactionAmountType.Expense },
  { id: 'salary', name: 'Зарплата', type: TransactionAmountType.Income },
];

describe('Правила транзакций', () => {
  it('группирует счета по типу, пропускает пустые группы и сохраняет идентификаторы', () => {
    const groups = getTransactionAccountOptions(
      ACCOUNTS.filter(({ type }) => type !== 'SAVINGS_ACCOUNT'),
    );
    expect(groups.map(({ label }) => label)).toEqual(['Дебетовые карты', 'Кредитные карты']);
    expect(groups[1].options).toContainEqual(expect.objectContaining({ value: 'ozon-credit' }));
    expect(groups[0].options).toContainEqual(expect.objectContaining({ value: 'sber' }));
  });

  it.each(['-1', '0', '1,001', '1.000', 'foo', '999999999999999999999'])(
    'отклоняет сумму %s',
    (input) => {
      expect(parseTransactionAmount(input)).toBeUndefined();
    },
  );

  it('переводит рубли в целые копейки и форматирует точное значение', () => {
    expect(parseTransactionAmount('1 299,07')).toBe(129907);
    expect(parseTransactionAmount('0.01')).toBe(1);
    expect(formatTransactionAmount(129907n)).toBe('1\u00a0299,07');
  });

  it('отклоняет доход на кредитный счёт и недействительную дату', () => {
    const { errors, transaction } = validateTransactionDraft({
      accounts: ACCOUNTS,
      categories: CATEGORIES,
      draft: {
        categoryId: 'salary',
        accountId: 'ozon-credit',
        amount: '100',
        date: '2026-02-31',
        description: '',
      },
    });

    expect(errors).toHaveProperty('accountId');
    expect(errors).toHaveProperty('date');
    expect(transaction).toBeUndefined();
  });

  it('учитывает покупки с разных счетов в бюджете категории ровно один раз', () => {
    const category: CategoryRecord = {
      id: 'food',
      values: {
        name: 'Еда',
        type: TransactionAmountType.Expense,
        budget: { limit: 20000, period: 'month' },
      },
      amount: 0,
    };
    const transactions: Transaction[] = [
      { id: 'one', accountId: 'debit', amountKopecks: 300000 },
      { id: 'two', accountId: 'tinkoff-credit-1', amountKopecks: 250000 },
      { id: 'three', accountId: 'ozon-credit', amountKopecks: 150000 },
      { id: 'removed', accountId: 'sber', amountKopecks: 100, removed: true },
      { id: 'previous', accountId: 'sber', amountKopecks: 100, date: '2026-11-25' },
    ].map((transaction) => ({
      categoryId: category.id,
      type: TransactionAmountType.Expense,
      date: '2026-12-01',
      ...transaction,
    }));

    expect(
      getCategoryActivity({ categories: [category], transactions, now: new Date(2026, 11, 13) })[0],
    ).toMatchObject({ amount: 7000, transactionCount: 3 });
  });

  it('сохраняет черновик при ошибке и блокирует повторный вызов сохранения', async () => {
    const onSave = vi.fn().mockRejectedValue(new Error('Ошибка сохранения'));
    const { result } = renderHook(() =>
      useTransactionForm({ accounts: ACCOUNTS, categories: CATEGORIES, onSave }),
    );
    act(() => result.current.openForm());
    act(() => result.current.selectMode('single'));
    act(() =>
      result.current.changeSingle({ categoryId: 'food', accountId: 'sber', amount: '10,25' }),
    );

    await act(async () => {
      await Promise.all([result.current.save(), result.current.save()]);
    });

    expect(onSave).toHaveBeenCalledOnce();
    expect(result.current.open).toBe(true);
    expect(result.current.single.amount).toBe('10,25');
  });
});
