import { useTransactionForm } from 'src/modules/CreateTransactionModal/hooks/useTransactionForm';
import { useAppDispatch, useAppSelector } from 'src/shared/hooks';
import { selectEntryCategories } from 'src/store/slices/categoriesSlice/selectors';
import { transactionsSlice } from 'src/store/slices/transactionsSlice/transactionsSlice';

export const useTransactionsAdd = () => {
  const dispatch = useAppDispatch();
  const categories = useAppSelector(selectEntryCategories);
  const form = useTransactionForm({
    categories,
    onSave: (transactions) => {
      dispatch(transactionsSlice.actions.transactionsAdded(transactions));
    },
  });

  return { categories, form };
};
