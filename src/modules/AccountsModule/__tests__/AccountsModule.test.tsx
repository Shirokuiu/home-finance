import { Provider } from 'react-redux';
import { createMockStore } from 'src/testConfig';
import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import AccountsModule from 'src/modules/AccountsModule/AccountsModule';

it('показывает использование лимита только на кредитных картах и совмещает фильтры', async () => {
  render(
    <Provider store={createMockStore()}>
      <AccountsModule />
    </Provider>,
  );
  expect(screen.getAllByRole('article')).toHaveLength(7);
  expect(screen.getAllByRole('progressbar')).toHaveLength(2);
  expect(screen.getByText('23,3%')).toBeInTheDocument();
  expect(screen.getByText('11,7%')).toBeInTheDocument();

  fireEvent.change(screen.getByPlaceholderText('Найти...'), { target: { value: 'ozon' } });
  expect(screen.getAllByRole('article')).toHaveLength(2);
  fireEvent.mouseDown(screen.getByLabelText('Тип счёта'));
  fireEvent.click(await screen.findByTitle('Кредитные карты'));
  expect(screen.getAllByRole('article')).toHaveLength(1);
  expect(screen.getByText('23,3%')).toBeInTheDocument();
});
