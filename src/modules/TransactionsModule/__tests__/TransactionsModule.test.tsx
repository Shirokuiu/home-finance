import { ConfigProvider } from 'antd';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import dayjs from 'dayjs';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import TransactionsModule from 'src/modules/TransactionsModule/TransactionsModule';
import { createMockStore } from 'src/testConfig';

const renderTransactions = async () => {
  const store = createMockStore();
  const originalCount = store.getState().transactions.length;
  render(
    <Provider store={store}>
      <ConfigProvider theme={{ zeroRuntime: true, token: { motion: false } }}>
        <TransactionsModule />
      </ConfigProvider>
    </Provider>,
  );

  fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));
  const dialog = within(await screen.findByRole('dialog'));

  return { store, originalCount, dialog };
};

const selectOption = async ({ input, value }: { input: HTMLElement; value: string }) => {
  fireEvent.keyDown(input, { key: 'ArrowDown', keyCode: 40 });
  fireEvent.click(
    await screen.findByText(value, {
      selector: [
        '.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option-content',
        '.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option-content > div',
      ].join(', '),
    }),
  );
};

describe('Добавление транзакций', { timeout: 25000 }, () => {
  it('создаёт перевод без категории, позволяет его изменить и отменить', async () => {
    const { store, dialog, originalCount } = await renderTransactions();
    const initial = store.getState().accounts;
    fireEvent.click(dialog.getByRole('radio', { name: 'Перевод' }));
    await selectOption({
      input: dialog.getByLabelText('Счёт отправления'),
      value: 'Сбербанк — Дебетовая карта',
    });
    await selectOption({
      input: dialog.getByLabelText('Счёт получения'),
      value: 'Ozon Банк — Кредитная карта',
    });
    expect(
      await dialog.findByText('Погашение задолженности по кредитной карте'),
    ).toBeInTheDocument();
    fireEvent.change(dialog.getByLabelText('Сумма, ₽'), { target: { value: '25000' } });
    fireEvent.click(dialog.getByRole('button', { name: 'Перевести' }));
    expect(
      await dialog.findByText('Недостаточно средств на счёте отправления'),
    ).toBeInTheDocument();
    fireEvent.change(dialog.getByLabelText('Сумма, ₽'), { target: { value: '1000' } });
    fireEvent.click(dialog.getByRole('button', { name: 'Перевести' }));
    const row = (await screen.findByText('Перевод между счетами')).closest('tr')!;
    expect(store.getState().transactions).toHaveLength(originalCount);
    expect(store.getState().accounts[1]).toMatchObject({ balance: 23500 });
    const filter = document.querySelector<HTMLInputElement>(
      '.app-multi-select-with-all__option-select input',
    )!;
    await selectOption({ input: filter, value: 'Переводы' });
    expect(screen.queryByText('Описание 2')).not.toBeInTheDocument();
    fireEvent.click(within(row).getByLabelText('Редактировать перевод'));
    const edit = within(await screen.findByRole('dialog'));
    fireEvent.change(edit.getByLabelText('Сумма, ₽'), { target: { value: '2000' } });
    fireEvent.click(edit.getByRole('button', { name: 'Сохранить' }));
    await waitFor(() => expect(store.getState().accounts[1]).toMatchObject({ balance: 22500 }));
    fireEvent.click(within(row).getByLabelText('Удалить строку'));
    expect(store.getState().accounts).toEqual(initial);
  });
  it('сохраняет покупку с копейками и оставляет реквизиты для следующей операции', async () => {
    const { store, originalCount, dialog } = await renderTransactions();
    fireEvent.click(dialog.getByRole('radio', { name: 'Одна транзакция' }));
    await selectOption({ input: dialog.getByLabelText('Категория'), value: 'Продукты' });
    await selectOption({
      input: dialog.getByLabelText('Счёт'),
      value: 'Ozon Банк — Кредитная карта',
    });
    expect(dialog.queryByLabelText('Тип')).not.toBeInTheDocument();
    const amount = dialog.getByLabelText('Сумма, ₽');
    fireEvent.change(amount, { target: { value: '120,05' } });
    fireEvent.change(dialog.getByLabelText('Описание'), { target: { value: 'Первая покупка' } });
    fireEvent.keyDown(amount, { key: 'Enter' });

    await waitFor(() => expect(store.getState().transactions).toHaveLength(originalCount + 1));
    expect(store.getState().transactions[0]).toMatchObject({
      categoryId: 'groceries',
      accountId: 'ozon-credit',
      type: 'EXPENSE',
      amountKopecks: 12005,
      description: 'Первая покупка',
    });
    expect(await screen.findByText('Первая покупка')).toBeInTheDocument();
    expect(dialog.getByText('Ozon Банк — Кредитная карта')).toBeInTheDocument();
    expect(dialog.getByLabelText('Описание')).toHaveValue('');
    expect(amount).toHaveValue('');
    expect(amount).toHaveFocus();
  });

  it('добавляет строку по Enter и сохраняет пакет только после исправления ошибок', async () => {
    const { store, originalCount, dialog } = await renderTransactions();
    fireEvent.click(dialog.getByRole('radio', { name: 'Массовое добавление' }));
    expect(dialog.getAllByText('Т-Банк — Дебетовая карта')).toHaveLength(2);
    expect(dialog.getByRole('button', { name: 'Удалить строку' })).toBeDisabled();
    const defaultAccount = dialog.getByLabelText('Счёт для новых строк');
    await selectOption({ input: defaultAccount, value: 'Ozon Банк — Кредитная карта' });
    await selectOption({
      input: dialog.getAllByLabelText('Категория строки')[0],
      value: 'Продукты',
    });
    fireEvent.change(dialog.getAllByLabelText('Сумма строки, ₽')[0], {
      target: { value: '100.25' },
    });
    expect(dialog.getByRole('button', { name: 'Сохранить все (1)' })).toBeInTheDocument();
    expect(dialog.getByText('Покупки по кредитным картам').parentElement).toHaveTextContent('0 ₽');
    fireEvent.click(dialog.getByRole('button', { name: 'Применить счёт ко всем' }));
    fireEvent.keyDown(dialog.getAllByLabelText('Дата строки')[0], { key: 'Enter' });
    await waitFor(() => expect(dialog.getAllByLabelText('Категория строки')).toHaveLength(2));
    expect(dialog.getAllByLabelText('Категория строки')[1]).toHaveFocus();

    fireEvent.change(dialog.getAllByLabelText('Описание строки')[1], {
      target: { value: 'Доход из пакета' },
    });
    fireEvent.click(dialog.getByRole('button', { name: 'Сохранить все (1)' }));
    expect(await dialog.findByText('Введите сумму')).toBeInTheDocument();
    expect(store.getState().transactions).toHaveLength(originalCount);

    await selectOption({
      input: dialog.getAllByLabelText('Категория строки')[1],
      value: 'Зарплата',
    });
    fireEvent.change(dialog.getAllByLabelText('Сумма строки, ₽')[1], {
      target: { value: '200,75' },
    });
    expect(await dialog.findByText('Доход нельзя зачислить на кредитный счёт')).toBeInTheDocument();
    await selectOption({ input: defaultAccount, value: 'Сбербанк — Дебетовая карта' });
    expect(dialog.getByText('Доход нельзя зачислить на кредитный счёт')).toBeInTheDocument();
    fireEvent.click(dialog.getByRole('button', { name: 'Применить счёт ко всем' }));
    await selectOption({
      input: dialog.getAllByLabelText('Счёт строки')[0],
      value: 'Ozon Банк — Кредитная карта',
    });
    const creditSummary = dialog.getByText('Покупки по кредитным картам').parentElement;
    expect(creditSummary).toHaveTextContent('100,25 ₽');
    expect(await dialog.findByRole('button', { name: 'Сохранить все (2)' })).toBeInTheDocument();
    fireEvent.click(dialog.getByRole('button', { name: 'Добавить строку' }));
    expect(dialog.getAllByLabelText('Категория строки')).toHaveLength(3);
    const secondAmount = dialog.getAllByLabelText('Сумма строки, ₽')[1];
    act(() => secondAmount.focus());
    fireEvent.keyDown(secondAmount, {
      key: 'Enter',
      ctrlKey: true,
    });

    await waitFor(() => expect(store.getState().transactions).toHaveLength(originalCount + 2));
    expect(store.getState().transactions.slice(0, 2)).toMatchObject([
      { accountId: 'ozon-credit', amountKopecks: 10025, type: 'EXPENSE' },
      { accountId: 'sber', amountKopecks: 20075, type: 'INCOME' },
    ]);
    expect(await screen.findByText('Доход из пакета')).toBeInTheDocument();
  });

  it('сохраняет черновики при переключении режима и запрашивает подтверждение закрытия', async () => {
    const { dialog } = await renderTransactions();
    fireEvent.click(dialog.getByRole('radio', { name: 'Одна транзакция' }));
    fireEvent.change(dialog.getByLabelText('Описание'), { target: { value: 'Черновик' } });
    fireEvent.click(dialog.getByRole('radio', { name: 'Массовое добавление' }));
    fireEvent.change(dialog.getByLabelText('Описание строки'), { target: { value: 'Пакет' } });
    fireEvent.click(dialog.getByRole('radio', { name: 'Одна транзакция' }));
    expect(dialog.getByLabelText('Описание')).toHaveValue('Черновик');
    fireEvent.click(dialog.getByRole('button', { name: 'Отмена' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Продолжить ввод' }));
    expect(dialog.getByLabelText('Описание')).toHaveValue('Черновик');
    fireEvent.click(dialog.getByRole('radio', { name: 'Массовое добавление' }));
    expect(dialog.getByLabelText('Описание строки')).toHaveValue('Пакет');
  });

  it('подставляет общую дату только в новые строки и меняет все даты по отдельной кнопке', async () => {
    const { dialog, store, originalCount } = await renderTransactions();
    fireEvent.click(dialog.getByRole('radio', { name: 'Массовое добавление' }));
    const initialDate = dialog.getByLabelText<HTMLInputElement>('Дата строки').value;
    const today = dayjs();
    const newDate = today.date(today.date() === 10 ? 11 : 10);

    fireEvent.click(dialog.getByLabelText('Дата для новых строк'));
    fireEvent.click(await screen.findByTitle(newDate.format('YYYY-MM-DD')));
    const displayDate = newDate.format('DD.MM.YYYY');
    expect(dialog.getByLabelText('Дата строки')).toHaveValue(initialDate);
    fireEvent.click(dialog.getByRole('button', { name: 'Добавить строку' }));
    expect(dialog.getAllByLabelText('Дата строки')[1]).toHaveValue(displayDate);
    fireEvent.click(dialog.getByRole('button', { name: 'Применить дату ко всем' }));
    expect(dialog.getAllByLabelText('Дата строки')[0]).toHaveValue(displayDate);

    fireEvent.click(dialog.getAllByRole('button', { name: 'Удалить строку' })[0]);
    expect(dialog.getAllByLabelText('Дата строки')).toHaveLength(1);
    expect(dialog.getByRole('button', { name: 'Удалить строку' })).toBeDisabled();
    expect(store.getState().transactions).toHaveLength(originalCount);
  });
});
