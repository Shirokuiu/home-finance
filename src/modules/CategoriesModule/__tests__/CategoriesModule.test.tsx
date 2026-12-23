import { ConfigProvider } from 'antd';
import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import CategoriesModule from 'src/modules/CategoriesModule/CategoriesModule';
import { transactionsSlice } from 'src/store/slices/transactionsSlice/transactionsSlice';
import { categoriesSlice } from 'src/store/slices/categoriesSlice/categoriesSlice';

const renderCategories = () => {
  const store = configureStore({
    reducer: { categories: categoriesSlice.reducer, transactions: transactionsSlice.reducer },
  });

  render(
    <Provider store={store}>
      <ConfigProvider theme={{ token: { motion: false } }}>
        <CategoriesModule />
      </ConfigProvider>
    </Provider>,
  );

  return store;
};

describe('Форма категорий', { timeout: 15000 }, () => {
  it('валидирует название, создаёт расход без лимита и сбрасывает форму при повторном открытии', async () => {
    const store = renderCategories();

    fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));
    const dialog = within(await screen.findByRole('dialog'));
    expect(dialog.getByText('Создание категории')).toBeInTheDocument();
    const name = dialog.getByLabelText('Название категории');
    fireEvent.change(name, { target: { value: '   ' } });
    fireEvent.click(dialog.getByRole('button', { name: 'Создать категорию' }));
    expect(await dialog.findByText('Введите название категории')).toBeInTheDocument();

    fireEvent.change(name, { target: { value: '  Подарки  ' } });
    fireEvent.click(dialog.getByRole('checkbox', { name: 'Установить лимит расходов' }));
    fireEvent.change(await dialog.findByLabelText('Лимит расходов, ₽'), {
      target: { value: '5000' },
    });
    fireEvent.click(dialog.getByRole('checkbox', { name: 'Установить лимит расходов' }));
    await waitFor(() =>
      expect(dialog.queryByLabelText('Лимит расходов, ₽')).not.toBeInTheDocument(),
    );

    fireEvent.click(dialog.getByRole('button', { name: 'Создать категорию' }));
    expect(
      await screen.findByRole('button', { name: 'Действия для категории «Подарки»' }),
    ).toBeInTheDocument();
    expect(store.getState().categories.at(-1)?.values).toEqual({
      name: 'Подарки',
      type: 'EXPENSE',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));
    expect(screen.getByLabelText('Название категории')).toHaveValue('');
  });

  it('открывает редактирование из меню, блокирует смену типа и сохраняет фактические расходы', async () => {
    const store = renderCategories();

    fireEvent.click(screen.getByRole('button', { name: 'Действия для категории «Дом»' }));
    fireEvent.click(await screen.findByRole('menuitem', { name: /Редактировать/ }));

    const dialog = within(await screen.findByRole('dialog'));
    expect(dialog.getByText('Редактирование категории')).toBeInTheDocument();
    expect(dialog.getByLabelText('Название категории')).toHaveValue('Дом');
    expect(dialog.getByRole('radio', { name: 'Доходы' })).toBeDisabled();
    expect(dialog.queryByRole('article')).not.toBeInTheDocument();
    fireEvent.change(dialog.getByLabelText('Название категории'), { target: { value: 'Жильё' } });
    fireEvent.click(dialog.getByRole('button', { name: 'Сохранить изменения' }));

    expect(
      await screen.findByRole('button', { name: 'Действия для категории «Жильё»' }),
    ).toBeInTheDocument();
    expect(store.getState().categories[0]).toMatchObject({ amount: 18000, transactionCount: 40 });
  });

  it('валидирует погашение только для кредита', async () => {
    const store = renderCategories();

    fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));
    const dialog = within(await screen.findByRole('dialog'));
    expect(dialog.getByText('Создание категории')).toBeInTheDocument();
    fireEvent.click(dialog.getByRole('radio', { name: 'Кредиты' }));
    fireEvent.change(dialog.getByLabelText('Название категории'), {
      target: { value: 'Новая категория' },
    });
    fireEvent.change(await dialog.findByLabelText('Сумма кредита, ₽'), {
      target: { value: '10000' },
    });
    const repaid = dialog.getByLabelText('Погашено основного долга, ₽');
    fireEvent.change(repaid, { target: { value: '12000' } });
    expect(
      await dialog.findByText(
        'Погашенный долг не может превышать сумму кредита',
        {},
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();

    fireEvent.click(dialog.getByRole('radio', { name: 'Доходы' }));
    fireEvent.click(await dialog.findByRole('checkbox', { name: 'Указать график поступлений' }));
    expect(await dialog.findByLabelText('День аванса')).toBeInTheDocument();
    expect(dialog.getByLabelText('День расчёта')).toBeInTheDocument();
    expect(dialog.queryByLabelText('Сумма кредита, ₽')).not.toBeInTheDocument();
    fireEvent.click(dialog.getByRole('button', { name: 'Создать категорию' }));

    await waitFor(() => {
      expect(store.getState().categories.at(-1)?.values).toEqual({
        name: 'Новая категория',
        type: 'INCOME',
        schedule: {},
      });
    });
  });

  it.each([
    { day: 1, caption: '1-е число' },
    { day: 'month-end', caption: 'Последний день месяца' },
  ])('сохраняет кредит с днём платежа «$caption»', async ({ day, caption }) => {
    const store = renderCategories();

    fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));
    const dialog = within(await screen.findByRole('dialog'));
    fireEvent.click(dialog.getByRole('radio', { name: 'Кредиты' }));
    fireEvent.change(dialog.getByLabelText('Название категории'), {
      target: { value: 'Автокредит' },
    });
    fireEvent.change(await dialog.findByLabelText('Сумма кредита, ₽'), {
      target: { value: '10000' },
    });
    fireEvent.change(dialog.getByLabelText('Ежемесячный платёж, ₽'), { target: { value: '1000' } });
    const paymentDay = dialog.getByLabelText('День платежа');
    fireEvent.keyDown(paymentDay, { key: 'ArrowDown', keyCode: 40 });
    if (day === 'month-end') {
      fireEvent.keyDown(paymentDay, { key: 'ArrowUp', keyCode: 38 });
      fireEvent.keyDown(paymentDay, { key: 'Enter', keyCode: 13 });
    } else {
      fireEvent.click(
        await screen.findByText('1', { selector: '.ant-select-item-option-content' }),
      );
    }

    fireEvent.click(dialog.getByRole('button', { name: 'Создать категорию' }));
    expect(
      await screen.findByRole('button', { name: 'Действия для категории «Автокредит»' }),
    ).toBeInTheDocument();
    expect(await screen.findByText(`Платёж ${caption}`)).toBeInTheDocument();
    expect(store.getState().categories.at(-1)?.values).toMatchObject({
      type: 'CREDIT',
      principal: 10000,
      repaidPrincipal: 0,
      monthlyPayment: 1000,
      paymentDay: day,
    });
  });
});

it('хранит настройки планирования независимо от расходного лимита', async () => {
  const store = renderCategories();
  fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));
  const dialog = within(await screen.findByRole('dialog'));
  fireEvent.change(dialog.getByLabelText('Название категории'), { target: { value: 'Спорт' } });
  fireEvent.click(dialog.getByRole('checkbox', { name: 'Участвует в ежемесячном планировании' }));
  fireEvent.change(await dialog.findByLabelText('Целевая сумма, ₽'), {
    target: { value: '2500,25' },
  });
  fireEvent.click(
    dialog.getByRole('checkbox', { name: 'Переносить перерасход на следующий месяц' }),
  );
  fireEvent.click(dialog.getByRole('button', { name: 'Создать категорию' }));
  await waitFor(() =>
    expect(store.getState().categories.at(-1)?.values).toMatchObject({
      name: 'Спорт',
      planning: { strategy: 'target', amount: 250025, carryPositive: true, carryNegative: false },
    }),
  );
  expect(store.getState().categories.at(-1)?.values).not.toHaveProperty('budget');
}, 20000);
