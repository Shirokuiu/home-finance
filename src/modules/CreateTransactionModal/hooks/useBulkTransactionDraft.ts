import type { AccountOption } from 'src/shared/accounts/types';
import { nanoid } from '@reduxjs/toolkit';
import { useEffect, useState } from 'react';
import {
  createTransactionDraft,
  isTransactionDraftEmpty,
  validateTransactionDraft,
} from 'src/modules/CreateTransactionModal/helpers';
import type {
  BulkTransactionRow,
  BulkTransactionsTableProps,
  TransactionDraftValidation,
} from 'src/modules/CreateTransactionModal/types';
import { DEFAULT_DEBIT_ACCOUNT_ID } from 'src/shared/transactions/constants';
import type { EntryCategory } from 'src/shared/transactions/types';

export const useBulkTransactionDraft = ({
  accounts,
  today,
  categories,
}: {
  accounts: AccountOption[];
  today: string;
  categories: readonly EntryCategory[];
}) => {
  const [rows, setRows] = useState<BulkTransactionRow[]>([]);
  const [defaultAccountId, setDefaultAccountId] = useState<string>(DEFAULT_DEBIT_ACCOUNT_ID);
  const [defaultDate, setDefaultDate] = useState(today);
  const [focusRow, setFocusRow] = useState<string>();
  const [showErrors, setShowErrors] = useState(false);

  // После добавления строки переводим фокус на уже отрисованный селект категории.
  useEffect(() => {
    if (focusRow) {
      document.getElementById(`bulk-category-${focusRow}`)?.focus();
    }
  }, [focusRow]);

  const createRow = ({ date, accountId }: { date: string; accountId?: string }) => ({
    key: nanoid(),
    ...createTransactionDraft(date),
    accountId,
  });
  const reset = (date: string) => {
    setRows([createRow({ date, accountId: DEFAULT_DEBIT_ACCOUNT_ID })]);
    setDefaultAccountId(DEFAULT_DEBIT_ACCOUNT_ID);
    setDefaultDate(date);
    setFocusRow(undefined);
    setShowErrors(false);
  };
  const addRow = () => {
    const row = createRow({ date: defaultDate, accountId: defaultAccountId });
    setRows((previous) => [...previous, row]);
    setFocusRow(row.key);
  };
  const onChange: BulkTransactionsTableProps['onChange'] = ({ key, changes }) =>
    setRows((previous) => previous.map((row) => (row.key === key ? { ...row, ...changes } : row)));
  const onRemove = (key: string) =>
    setRows((previous) =>
      previous.length > 1 ? previous.filter((row) => row.key !== key) : previous,
    );
  const applyDateToAll = () =>
    setRows((previous) => previous.map((row) => ({ ...row, date: defaultDate })));

  const applyAccountToAll = () => {
    if (defaultAccountId) {
      setRows((previous) => previous.map((row) => ({ ...row, accountId: defaultAccountId })));
    }
  };

  const validationByRow = new Map<string, TransactionDraftValidation>();
  for (const row of rows) {
    if (!isTransactionDraftEmpty(row)) {
      validationByRow.set(row.key, validateTransactionDraft({ draft: row, accounts, categories }));
    }
  }

  const validations = [...validationByRow.values()];
  const ready = validations.flatMap(({ transaction }) => (transaction ? [transaction] : []));
  const rowErrors = new Map(
    showErrors ? [...validationByRow].map(([key, { errors }]) => [key, errors]) : [],
  );
  const invalidRows = validations.length !== ready.length;

  return {
    rows,
    defaultAccountId,
    setDefaultAccountId,
    applyAccountToAll,
    defaultDate,
    setDefaultDate,
    reset,
    addRow,
    onChange,
    onRemove,
    applyDateToAll,
    ready,
    invalidRows,
    rowErrors,
    showValidation: () => setShowErrors(true),
    canContinueRow: (key: string) => Boolean(validationByRow.get(key)?.transaction),
    dirty:
      validations.length > 0 ||
      defaultAccountId !== DEFAULT_DEBIT_ACCOUNT_ID ||
      defaultDate !== today ||
      rows.some((row) => row.date !== today || row.accountId !== DEFAULT_DEBIT_ACCOUNT_ID),
  };
};
