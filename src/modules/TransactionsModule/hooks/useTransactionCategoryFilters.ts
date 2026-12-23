import { TRANSFER_FILTER } from 'src/shared/planning/constants';
import { ALL_TRANSACTION_CATEGORIES } from 'src/modules/TransactionsModule/constants';
import { useAppSelector } from 'src/shared/hooks';
import { selectEntryCategories } from 'src/store/slices/categoriesSlice/selectors';

export const useTransactionCategoryFilters = () => {
  const categories = useAppSelector(selectEntryCategories);

  return [
    { label: 'Все категории', value: ALL_TRANSACTION_CATEGORIES },
    { label: 'Переводы', value: TRANSFER_FILTER },
    ...categories.map(({ id, name }) => ({ label: name, value: id })),
  ];
};
