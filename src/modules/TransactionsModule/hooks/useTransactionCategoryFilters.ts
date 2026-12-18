import { ALL_TRANSACTION_CATEGORIES } from 'src/modules/TransactionsModule/constants';
import { useAppSelector } from 'src/shared/hooks';
import { selectEntryCategories } from 'src/store/slices/categoriesSlice/selectors';

export const useTransactionCategoryFilters = () => {
  const categories = useAppSelector(selectEntryCategories);

  return [
    { label: 'Все категории', value: ALL_TRANSACTION_CATEGORIES },
    ...categories.map(({ id, name }) => ({ label: name, value: id })),
  ];
};
