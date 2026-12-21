import { ConfigProvider } from 'antd';
import { fireEvent, render, screen, within, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { describe, it, expect } from 'vitest';
import AccountsModule from 'src/modules/AccountsModule/AccountsModule';
import TransactionsModule from 'src/modules/TransactionsModule/TransactionsModule';
import { accountsSlice } from 'src/store/slices/accountsSlice/accountsSlice';
import { createMockStore } from 'src/testConfig';

const createAccount = async () => {
  const store = createMockStore();
  const view = render(
    <Provider store={store}>
      <ConfigProvider theme={{ zeroRuntime: true, token: { motion: false } }}>
        <AccountsModule />
      </ConfigProvider>
    </Provider>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));
  const dialog = within(await screen.findByRole('dialog'));
  const submit = () => fireEvent.click(dialog.getByRole('button', { name: 'Добавить' }));
  return { store, dialog, submit, view };
};
const change = ({ label, value }: { label: string; value: string }) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const select = async ({ input, value }: { input: HTMLElement; value: string }) => {
  fireEvent.keyDown(input, { key: 'ArrowDown', keyCode: 40 });
  fireEvent.click(
    await screen.findByText(value, {
      selector:
        '.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option-content',
    }),
  );
};

describe('Форма счёта', { timeout: 20000 }, () => {
  it('проверяет реквизиты и обновляет существующий счёт без повторного зачисления', async () => {
    const { store, dialog, submit } = await createAccount();
    change({ label: 'Название счёта', value: '   ' });
    change({ label: 'Последние 4 цифры карты', value: '12' });
    change({ label: 'Начальный баланс, ₽', value: '12,345' });
    submit();
    expect(await dialog.findByText('Введите название счёта')).toBeInTheDocument();
    expect(dialog.getByText('Введите ровно четыре цифры')).toBeInTheDocument();
    expect(dialog.getByText('Укажите сумму с точностью до копеек')).toBeInTheDocument();
    change({ label: 'Название счёта', value: '  Моя   карта ' });
    change({ label: 'Последние 4 цифры карты', value: '0012' });
    change({ label: 'Начальный баланс, ₽', value: '12,34' });
    submit();
    const button = await screen.findByRole('button', {
      name: 'Действия для счёта «Моя карта •• 0012»',
    });
    const before = store.getState().accounts;
    fireEvent.click(button);
    fireEvent.click(await screen.findByText('Редактировать'));
    const edit = within(await screen.findByRole('dialog'));
    expect(edit.getByRole('radio', { name: 'Кредитная карта' })).toBeDisabled();
    change({ label: 'Название счёта', value: 'Покупки' });
    fireEvent.click(edit.getByRole('button', { name: 'Сохранить' }));
    await screen.findByText('Покупки •• 0012');
    expect(store.getState().accounts).toHaveLength(before.length);
    expect(store.getState().accounts.at(-1)).toMatchObject({
      id: before.at(-1)?.id,
      balance: 12.34,
      lastFour: '0012',
    });
  });
  it('разделяет обязательный платёж и льготный период, показывает ноль при превышении лимита', async () => {
    const { store, dialog, submit } = await createAccount();
    fireEvent.click(dialog.getByRole('radio', { name: 'Кредитная карта' }));
    change({ label: 'Название счёта', value: 'Кредит' });
    await dialog.findByLabelText('Кредитный лимит, ₽');
    change({ label: 'Кредитный лимит, ₽', value: '100' });
    change({ label: 'Текущая задолженность, ₽', value: '120' });
    await waitFor(() => expect(dialog.getByRole('status')).toHaveTextContent(/^0 ₽$/));
    fireEvent.click(dialog.getByText('Льготный период'));
    await select({
      input: dialog.getByLabelText('Тип льготного периода'),
      value: 'Расчётный и платёжный периоды',
    });
    await dialog.findByLabelText('День формирования выписки');
    change({ label: 'День формирования выписки', value: '32' });
    await select({
      input: dialog.getByLabelText('Тип льготного периода'),
      value: 'С первой покупки',
    });
    await waitFor(() =>
      expect(dialog.queryByLabelText('День формирования выписки')).not.toBeInTheDocument(),
    );
    change({ label: 'Сумма для сохранения льготного периода, ₽', value: '90' });
    fireEvent.click(dialog.getByText('Минимальный платёж'));
    change({ label: 'Ближайший минимальный платёж, ₽', value: '10' });
    submit();
    await waitFor(() =>
      expect(store.getState().accounts.at(-1)).toMatchObject({
        type: 'CREDIT_CARD',
        debt: 120,
        grace: { mode: 'first', repayment: 90 },
        payment: { method: 'statement', nextAmount: 10 },
      }),
    );
    const card = screen.getByRole('heading', { name: 'Кредит' }).closest('article');
    expect(card?.querySelector('.account-card-module__amount')).toHaveTextContent(/^0 ₽$/);
    expect(store.getState().accounts.at(-1)).not.toHaveProperty('grace.statementDay');
  });
  it('сохраняет независимые даты и суммы при правке названия со свёрнутыми настройками', async () => {
    const store = createMockStore();
    const credit = {
      id: 'credit-test',
      name: 'Карта с выпиской',
      type: 'CREDIT_CARD',
      creditLimit: 120000,
      debt: 5000,
      grace: {
        mode: 'statement',
        days: 55,
        statementDay: 15,
        endDate: '2027-01-30',
        repayment: 4000,
      },
      payment: {
        method: 'percent',
        percent: 5,
        threshold: 300,
        nextAmount: 350,
        dueDate: '2027-01-18',
      },
    } as const;
    store.dispatch(accountsSlice.actions.accountSaved(credit));
    render(
      <Provider store={store}>
        <ConfigProvider theme={{ zeroRuntime: true, token: { motion: false } }}>
          <AccountsModule />
        </ConfigProvider>
      </Provider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Действия для счёта «Карта с выпиской»' }));
    fireEvent.click(await screen.findByText('Редактировать'));
    const dialog = within(await screen.findByRole('dialog'));
    await dialog.findByLabelText('День формирования выписки');
    await waitFor(() => expect(dialog.getByRole('status')).toHaveTextContent(/^115 000 ₽$/));
    expect(dialog.getByLabelText('Дата ближайшего платежа')).toHaveValue('18.01.2027');
    change({ label: 'Название счёта', value: 'Новая карта' });
    fireEvent.click(dialog.getByRole('button', { name: 'Сохранить' }));
    await screen.findByText('Новая карта');
    expect(store.getState().accounts.at(-1)).toMatchObject({ ...credit, name: 'Новая карта' });
  });
  it('не прибавляет прошлые проценты к балансу и позволяет выбрать счёт во всех полях транзакций', async () => {
    const { store, dialog, submit, view } = await createAccount();
    fireEvent.click(dialog.getByRole('radio', { name: 'Накопительный счёт' }));
    await dialog.findByText('Начисление процентов');
    change({ label: 'Название счёта', value: 'Резерв' });
    change({ label: 'Начальный баланс, ₽', value: '500' });
    fireEvent.click(dialog.getByText('Начисление процентов'));
    change({ label: 'Ранее полученные проценты, ₽', value: '50' });
    submit();
    await screen.findByText('Резерв');
    expect(store.getState().accounts.at(-1)).toMatchObject({ balance: 500, interest: 50 });
    view.unmount();
    render(
      <Provider store={store}>
        <ConfigProvider theme={{ zeroRuntime: true, token: { motion: false } }}>
          <TransactionsModule />
        </ConfigProvider>
      </Provider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));
    const transactions = within(await screen.findByRole('dialog'));
    const value = 'Резерв — Накопительный счёт';
    fireEvent.click(transactions.getByRole('radio', { name: 'Одна транзакция' }));
    await select({ input: transactions.getByLabelText('Счёт'), value });
    fireEvent.click(transactions.getByRole('radio', { name: 'Массовое добавление' }));
    await select({ input: transactions.getByLabelText('Счёт для новых строк'), value });
    await select({ input: transactions.getByLabelText('Счёт строки'), value });
    expect(transactions.getAllByText(value)).toHaveLength(2);
  });
});
