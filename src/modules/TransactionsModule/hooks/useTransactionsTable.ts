import { message } from 'antd';
import { validateTransactionDraft } from 'src/modules/CreateTransactionModal/helpers';
import { makeColumns } from 'src/modules/TransactionsModule/helpers';
import type { TransactionDataType } from 'src/shared/components/AppTable/types';
import { selectAccountOptions } from 'src/store/slices/accountsSlice/selectors';
import { useAppDispatch, useAppSelector } from 'src/shared/hooks';
import { TRANSACTION_DATES } from 'src/shared/transactions/constants';
import { parseTransactionDate } from 'src/shared/transactions/helpers';
import { selectEntryCategories } from 'src/store/slices/categoriesSlice/selectors';
import {
  selectTransactions,
  selectTransactionTableRows,
} from 'src/store/slices/transactionsSlice/selectors';
import { transactionsSlice } from 'src/store/slices/transactionsSlice/transactionsSlice';

export const useTransactionsTable = () => {
  const dispatch = useAppDispatch();
  const transactions = useAppSelector(selectTransactions);
  const accounts = useAppSelector(selectAccountOptions);
  const categories = useAppSelector(selectEntryCategories);
  const dataSource = useAppSelector(selectTransactionTableRows);
  const [notifications, messageHolder] = message.useMessage();
  const removedKeys = transactions.filter(({ removed }) => removed).map(({ id }) => id);

  const saveRow = (row: TransactionDataType) => {
    const transaction = transactions.find(({ id }) => id === row.key);
    if (!transaction || transaction.removed) {
      return;
    }

    const { transaction: values, errors } = validateTransactionDraft({
      accounts,
      categories,
      draft: {
        categoryId: row.categoryId,
        accountId: transaction.accountId,
        amount: row.amount.value,
        date: parseTransactionDate({ date: row.date, format: TRANSACTION_DATES.Display }).format(
          TRANSACTION_DATES.Storage,
        ),
        description: row.description,
      },
    });

    if (values) {
      dispatch(transactionsSlice.actions.transactionUpdated({ ...transaction, ...values }));
    } else {
      void notifications.error(Object.values(errors)[0]);
    }
  };

  const columns = makeColumns({
    categories,
    removedKeys,
    onRowChange: saveRow,
    onRowRemove: (id) =>
      dispatch(transactionsSlice.actions.transactionRemovalChanged({ id, removed: true })),
    onRowRestore: (id) =>
      dispatch(transactionsSlice.actions.transactionRemovalChanged({ id, removed: false })),
  });

  return { columns, dataSource, saveRow, messageHolder };
};
