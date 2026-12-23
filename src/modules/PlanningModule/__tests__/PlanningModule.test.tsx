import { ConfigProvider } from 'antd';
import { fireEvent, render, screen, within, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { expect, it } from 'vitest';
import { createMockStore } from 'src/testConfig';
import PlanningModule from '../PlanningModule';

it('сохраняет план месяца, допускает частичное пополнение и исключает повтор', async () => {
  const store = createMockStore();
  render(
    <Provider store={store}>
      <ConfigProvider theme={{ zeroRuntime: true, token: { motion: false } }}>
        <PlanningModule />
      </ConfigProvider>
    </Provider>,
  );
  const input = screen.getByLabelText('К пополнению: Дом');
  fireEvent.change(input, { target: { value: '10000' } });
  fireEvent.click(screen.getByText('Сохранить план'));
  fireEvent.click(screen.getByLabelText('Следующий месяц'));
  fireEvent.click(screen.getByLabelText('Предыдущий месяц'));
  expect(screen.getByLabelText('К пополнению: Дом')).toHaveValue('10000,00');
  fireEvent.click(screen.getByText('Пополнить категории'));
  const dialog = within(await screen.findByRole('dialog'));
  const home = dialog.getByLabelText('Пополнить: Дом');
  fireEvent.change(home, { target: { value: '9999999' } });
  expect(dialog.getByRole('button', { name: 'Пополнить' })).toBeDisabled();
  fireEvent.change(home, { target: { value: '5000' } });
  fireEvent.click(dialog.getAllByRole('checkbox')[1]);
  fireEvent.click(dialog.getByRole('button', { name: 'Пополнить' }));
  await waitFor(() => expect(store.getState().planning.allocations).toHaveLength(5));
  fireEvent.click(screen.getByText('Пополнить категории'));
  const again = within(await screen.findByRole('dialog'));
  expect(again.getByLabelText('Пополнить: Дом')).toHaveValue('5000,00');
  expect(again.getByLabelText('Пополнить: Продукты')).toHaveValue('24000,00');
  expect(again.getByLabelText('Пополнить: Транспорт')).toHaveValue('0,00');
}, 20000);

it('связывает частичное погашение с созданным обязательством', async () => {
  const store = createMockStore();
  render(
    <Provider store={store}>
      <ConfigProvider theme={{ zeroRuntime: true, token: { motion: false } }}>
        <PlanningModule />
      </ConfigProvider>
    </Provider>,
  );
  fireEvent.click(screen.getByText('Добавить обязательство'));
  const dialog = within(await screen.findByRole('dialog'));
  fireEvent.mouseDown(dialog.getByLabelText('Кредитная карта или кредит'));
  fireEvent.click(await screen.findByTitle('Ozon Банк — Кредитная карта'));
  fireEvent.change(dialog.getByLabelText('Минимальный платёж, ₽'), { target: { value: '1000' } });
  fireEvent.click(dialog.getByRole('button', { name: 'Сохранить' }));
  const item = await screen.findByText('Осталось 1 000 ₽');
  fireEvent.click(within(item.closest('article')!).getByRole('button', { name: 'Погасить' }));
  const transfer = within(await screen.findByRole('dialog'));
  expect(transfer.getByLabelText('Сумма, ₽')).toHaveValue('1000');
  fireEvent.mouseDown(transfer.getByLabelText('Счёт отправления'));
  fireEvent.click(await screen.findByTitle('Сбербанк — Дебетовая карта'));
  fireEvent.change(transfer.getByLabelText('Сумма, ₽'), { target: { value: '300' } });
  fireEvent.click(transfer.getByRole('button', { name: 'Перевести' }));
  expect(await screen.findByText('Осталось 700 ₽')).toBeInTheDocument();
  const { planning, accounts } = store.getState();
  expect(planning.transfers[0]).toMatchObject({
    obligationId: planning.obligations.at(-1)?.id,
    amountKopecks: 30000,
    to: 'ozon-credit',
  });
  expect(accounts.find((account) => account.id === 'ozon-credit')).toMatchObject({ debt: 34700 });
}, 20000);
